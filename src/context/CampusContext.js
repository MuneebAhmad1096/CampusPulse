import { createContext, useContext, useState } from "react";

const CampusContext = createContext();

const initialEvents = [
  {
    id: "1",
    title: "ACM Speed Programming Contest",
    society: "ACM",
    date: "15-06-2026",
    time: "12:00 PM",
    venue: "New Seminar Hall Old Campus PUCIT",
    history:
      "Hosted annually at PUCIT since 2012, the ACM Speed Programming Challenge is the department's flagship competitive coding tradition, preparing students for regional ICPC qualifiers.",
    goals:
      "Sharpen algorithmic thinking, optimize time and space complexity under strict 3-hour pressure, and build teamwork across C++, Python, and Java problem sets.",
    requirements:
      "Open to teams of 1–3 BSSE, BSCS, and BSIT students. Bring your valid PUCIT student ID card; lab workstations and compilers are provided on-site.",
  },
  {
    id: "2",
    title: "IEEE Robotics Workshop",
    society: "IEEE",
    date: "09-11-2026",
    time: "09:00 AM",
    venue: "New Campus PUCIT",
    history:
      "Organized by the IEEE PUCIT Student Branch, this hands-on engineering series connects theoretical classroom coursework with practical hardware, IoT, and modern software architectures.",
    goals:
      "Walk away with a working prototype, learn industry debugging workflows, and connect directly with senior mentors and visiting tech leads.",
    requirements:
      "Open to all semesters with zero prior hardware experience required. Bring a charged laptop with VS Code installed and your university registration card.",
  },
  {
    id: "3",
    title: "EMS Annual Welcome Dinner",
    society: "EMS",
    date: "29-11-2026",
    time: "07:00 PM",
    venue: "Old Campus PUCIT",
    history:
      "EMS has curated PUCIT's signature cultural evenings and welcome ceremonies for over a decade, bringing faculty, alumni, and students from both Old and New Campuses together.",
    goals:
      "Celebrate semester milestones, foster cross-batch networking beyond lecture halls, and enjoy live student performances, trivia, and a full dinner.",
    requirements:
      "Exclusive to enrolled PUCIT students and invited alumni. Digital pass verification and original university ID card are mandatory at the venue gate.",
  },
  {
    id: "4",
    title: "CyberSec CTF Qualifier",
    society: "CyberSec",
    date: "12-12-2026",
    time: "01:00 PM",
    venue: "New Campus PUCIT",
    history:
      "Launched by PUCIT's information security enthusiasts, the CyberSec CTF simulates real-world defensive and offensive security scenarios in a safe sandboxed environment.",
    goals:
      "Master foundational web exploitation, reverse engineering, cryptography, and binary analysis while competing on a live real-time leaderboard.",
    requirements:
      "Open to solo participants or duos from any semester. Bring a laptop capable of running Kali Linux or a browser-based terminal environment.",
  },
];

export default function CampusProvider({ children }) {
  const [user, setUser] = useState(null);
  const [passes, setPasses] = useState([]);
  const [events, setEvents] = useState(initialEvents);

  function loginUser(userData) {
    setUser(userData);
  }

  function logoutUser() {
    setUser(null);
  }

  function addPass(event) {
    if (passes.some((item) => item.id === event.id)) return false;
    const newPass = {
      ...event,
      passId: "PUCIT-" + event.id + "-" + (user?.rollNo || "PUCIT"),
    };
    setPasses((prev) => [newPass, ...prev]);
    return true;
  }

  function addEvent(newEvent) {
    const dummyEvent = { id: Date.now().toString(), ...newEvent };
    setEvents((prev) => [dummyEvent, ...prev]);
  }

  function deleteEvent(eventId) {
  if (!user || user.role !== "Organizer") return;

  const organizerSociety = (user.rollNo || "").trim().toLowerCase();

  setEvents((prev) =>
    prev.filter((event) => {
      if (event.id !== eventId) return true;
      const eventSociety = (event.society || "").trim().toLowerCase();
      return eventSociety !== organizerSociety;
    })
  );
}

  function removePass(id) {
  setPasses((prev) => prev.filter((item) => item.id !== id));
}

  return (
    <CampusContext.Provider
      value={{
        user,
        passes,
        events,
        loginUser,
        logoutUser,
        addPass,
        addEvent,
        deleteEvent,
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