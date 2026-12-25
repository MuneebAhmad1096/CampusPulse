import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const CampusContext = createContext(null);

export function CampusProvider({ children }) {
  const [user, setUser] = useState(null);
  const [events, setEvents] = useState([]);
  const [passes, setPasses] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load all events from Supabase on app start
  useEffect(() => {
    fetchEvents();
  }, []);

  // Load student's passes whenever user logs in
  useEffect(() => {
    if (user?.role === "Student" && user?.rollNo) {
      fetchPasses(user.rollNo);
    } else {
      setPasses([]);
    }
  }, [user]);

  async function fetchEvents() {
    setLoading(true);
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setEvents(data);
    }
    setLoading(false);
  }

  async function fetchPasses(rollNo) {
    const { data, error } = await supabase
      .from("passes")
      .select("*")
      .eq("student_roll_no", rollNo.trim().toUpperCase())
      .order("claimed_at", { ascending: false });

    if (!error && data) {
      setPasses(
        data.map((p) => ({
          ...p,
          id: p.event_id,
          passId: p.pass_id,
        }))
      );
    }
  }

  async function signUpUser({ email, password, name, rollNo, role }) {
    const cleanEmail = email.trim().toLowerCase();
    const cleanRoll = rollNo.trim().toUpperCase();

    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: {
        data: {
          name: name.trim(),
          roll_no: cleanRoll,
          role,
        },
      },
    });

    if (error) return { error };

    if (data.user) {
      await supabase.from("users").upsert([
        {
          id: data.user.id,
          email: cleanEmail,
          name: name.trim(),
          roll_no: cleanRoll,
          role,
        },
      ]);

      setUser({
        id: data.user.id,
        email: cleanEmail,
        name: name.trim(),
        rollNo: cleanRoll,
        role,
      });
    }

    return { data, error: null };
  }

  async function loginUser({ email, password }) {
    const cleanEmail = email.trim().toLowerCase();

    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });

    if (error) return { error };

    const { data: profile } = await supabase
      .from("users")
      .select("*")
      .eq("id", data.user.id)
      .single();

    const meta = data.user.user_metadata || {};
    const loggedInUser = {
      id: data.user.id,
      email: data.user.email,
      name: profile?.name || meta.name || "User",
      rollNo: profile?.roll_no || meta.roll_no || "",
      role: profile?.role || meta.role || "Student",
    };

    setUser(loggedInUser);
    return { data: loggedInUser, error: null };
  }

  async function logoutUser() {
    await supabase.auth.signOut();
    setUser(null);
    setPasses([]);
  }

  async function addEvent(newEvent) {
    const payload = {
      title: newEvent.title,
      society: newEvent.society,
      date: newEvent.date,
      time: newEvent.time,
      venue: newEvent.venue,
      history: newEvent.history || "",
      goals: newEvent.goals || "",
      requirements: newEvent.requirements || "",
      created_by: user?.name || user?.rollNo || "Organizer",
    };

    const { data, error } = await supabase
      .from("events")
      .insert([payload])
      .select()
      .single();

    if (!error && data) {
      setEvents((prev) => [data, ...prev]);
    }
    return { data, error };
  }

  async function deleteEvent(eventId) {
    if (!user || user.role !== "Organizer") return;

    const target = events.find((e) => String(e.id) === String(eventId));
    if (!target) return;

    const organizerSociety = (user.rollNo || "").trim().toLowerCase();
    const eventSociety = (target.society || "").trim().toLowerCase();
    if (organizerSociety !== eventSociety) return;

    const { error } = await supabase.from("events").delete().eq("id", eventId);
    if (!error) {
      setEvents((prev) => prev.filter((e) => String(e.id) !== String(eventId)));
    }
  }

  async function addPass(eventItem) {
    if (!user?.rollNo) return;

    const passCode = `CP-${eventItem.society.toUpperCase().slice(0, 3)}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const payload = {
      pass_id: passCode,
      event_id: eventItem.id,
      student_roll_no: user.rollNo.trim().toUpperCase(),
      student_name: user.name || "Student",
      title: eventItem.title,
      society: eventItem.society,
      date: eventItem.date,
      time: eventItem.time,
      venue: eventItem.venue,
    };

    const { data, error } = await supabase
      .from("passes")
      .insert([payload])
      .select()
      .single();

    if (!error && data) {
      setPasses((prev) => [
        { ...data, id: data.event_id, passId: data.pass_id },
        ...prev,
      ]);
    }
  }

  async function removePass(eventId) {
    if (!user?.rollNo) return;

    const { error } = await supabase
      .from("passes")
      .delete()
      .eq("event_id", eventId)
      .eq("student_roll_no", user.rollNo.trim().toUpperCase());

    if (!error) {
      setPasses((prev) => prev.filter((p) => String(p.id) !== String(eventId)));
    }
  }

  return (
    <CampusContext.Provider
      value={{
        user,
        events,
        passes,
        loading,
        fetchEvents,
        signUpUser,
        loginUser,
        logoutUser,
        addEvent,
        deleteEvent,
        addPass,
        removePass,
      }}
    >
      {children}
    </CampusContext.Provider>
  );
}

export function useCampus() {
  return useContext(CampusContext);
}