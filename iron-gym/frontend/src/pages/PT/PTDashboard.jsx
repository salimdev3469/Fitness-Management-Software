import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    FaUserTie,
    FaUsers,
    FaDumbbell,
    FaCheckCircle,
    FaChartLine,
    FaSignOutAlt,
    FaClipboardList
} from "react-icons/fa";
import trainerImg from "../../assets/trainer.png";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../../../firebase";

const PTDashboard = () => {
    const [trainer, setTrainer] = useState(null);
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);

    // Popups
    const [showClientPopup, setShowClientPopup] = useState(false);
    const [selectedClient, setSelectedClient] = useState(null);
    const [showManagePopup, setShowManagePopup] = useState(false);
    const [manageClient, setManageClient] = useState(null);

    const [weekPlan, setWeekPlan] = useState([
        { workout: "", meals: "" }, // Monday
        { workout: "", meals: "" }, // Tuesday
        { workout: "", meals: "" }, // Wednesday
        { workout: "", meals: "" }, // Thursday
        { workout: "", meals: "" }, // Friday
        { workout: "", meals: "" }, // Saturday
        { workout: "", meals: "" }, // Sunday
    ]);

    useEffect(() => {
        const data = localStorage.getItem("currentUser");
        if (data) {
            const parsed = JSON.parse(data);
            setTrainer(parsed);

            // Trainer’ın bağlı olduğu müşterileri Firestore’dan çek
            const fetchClients = async () => {
                try {
                    const clientsData = [];
                    if (parsed.clients) {
                        for (const clientId of parsed.clients) {
                            const docRef = doc(db, "users", clientId);
                            const docSnap = await getDoc(docRef);
                            if (docSnap.exists()) {
                                clientsData.push({ id: docSnap.id, ...docSnap.data() });
                            }
                        }
                    }
                    setClients(clientsData);
                } catch (err) {
                    console.error("Fetch clients error:", err);
                } finally {
                    setLoading(false);
                }
            };
            fetchClients();
        }
    }, []);

    const openClientPopup = (client) => {
        setSelectedClient(client);
        setShowClientPopup(true);
    };

    const openManagePopup = (client) => {
        setManageClient(client);
        setShowManagePopup(true);
        // Load existing week plan if exists
        setWeekPlan(client.weekPlan || Array(7).fill({ workout: "", meals: "" }));
    };

    const saveWeekPlan = async () => {
        try {
            const clientRef = doc(db, "users", manageClient.id);
            await setDoc(clientRef, { weekPlan }, { merge: true });
            // Update locally
            setClients(prev => prev.map(c => c.id === manageClient.id ? { ...c, weekPlan } : c));
            setShowManagePopup(false);
        } catch (err) {
            console.error("Save week plan error:", err);
        }
    };

    if (loading) return <div style={{ color: "#fff" }}>Loading...</div>;
    if (!trainer) return <div style={{ color: "#fff" }}>Trainer not found</div>;

    const trainerStats = [
        { title: "Active Clients", value: clients.length, icon: <FaUsers /> },
        { title: "Planned Workouts", value: 28, icon: <FaDumbbell /> },
        { title: "Completed Sessions", value: 22, icon: <FaCheckCircle /> },
        { title: "Avg Progress", value: "84%", icon: <FaChartLine /> },
    ];

    const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    return (
        <div style={{ minHeight: "100vh", backgroundColor: "#0a0a0a", color: "#fff", padding: "3rem 2rem" }}>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
                {/* Header */}
                <div id="trainer-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                        <img src={trainerImg} alt="Trainer" style={{ width: "70px", height: "70px", borderRadius: "50%", border: "2px solid #fff", objectFit: "cover" }} />
                        <div>
                            <h1 style={{ fontSize: "2.3rem", fontWeight: "700" }}>Welcome, <span style={{ color: "#aaa" }}>{trainer.name}</span></h1>
                            <p style={{ color: "#777", fontSize: "0.9rem" }}>Trainer Dashboard</p>
                        </div>
                    </div>
                    <div style={{ display: "flex", gap: "1rem" }}>
                        <button className="dashboard-btn logout" onClick={() => { localStorage.removeItem("currentUser"); window.location.href = "/login"; }}>
                            <FaSignOutAlt /> Log Out
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <section>
                    <h2 className="section-title">📊 Overview</h2>
                    <div className="stats-grid">
                        {trainerStats.map((stat, i) => (
                            <motion.div key={i} className="stat-card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }}>
                                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{stat.icon}</div>
                                <h3>{stat.title}</h3>
                                <p>{stat.value}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Clients */}
                <section>
                    <h2 className="section-title">💪 My Clients</h2>
                    <div className="member-list">
                        {clients.map((client, i) => (
                            <motion.div key={i} className="member-item" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }}>
                                <div style={{ cursor: "pointer" }} onClick={() => openClientPopup(client)}>
                                    <strong>{client.name}</strong>
                                    <p style={{ color: "#aaa", margin: 0 }}>Goal: {client.goal || "-"}</p>
                                    <p style={{ color: "#aaa", margin: 0 }}>
                                        Week: {client.weekPlan ? client.weekPlan.map((d, idx) => d.workout ? `${daysOfWeek[idx]}: ${d.workout}` : null).filter(Boolean).join(", ") : "-"}
                                    </p>
                                </div>
                                <button onClick={() => openManagePopup(client)} className="dashboard-btn" style={{ marginLeft: "auto" }}>
                                    <FaClipboardList /> Manage
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </section>
            </motion.div>

            {/* Client Info Popup */}
            {showClientPopup && selectedClient && (
                <div className="popup-overlay">
                    <div className="popup">
                        <h2>{selectedClient.name}</h2>
                        <p>Email: {selectedClient.email}</p>
                        <p>Goal: {selectedClient.goal}</p>
                        <p>Progress: {selectedClient.progress}%</p>
                        <p>Membership Days: {selectedClient.membershipDays || 0}</p>
                        <button className="close-btn" onClick={() => setShowClientPopup(false)}>Close</button>
                    </div>
                </div>
            )}
            {showManagePopup && manageClient && (
                <div className="popup-overlay">
                    <div className="popup manage-popup">
                        <h2>Manage {manageClient.name}</h2>
                        <div className="week-scroll">
                            {weekPlan.map((day, i) => (
                                <div key={i} className="day-item">
                                    <strong>{daysOfWeek[i]}</strong>
                                    <input
                                        type="text"
                                        placeholder="Workout"
                                        value={day.workout}
                                        onChange={(e) => {
                                            const newPlan = [...weekPlan];
                                            newPlan[i] = { ...newPlan[i], workout: e.target.value };
                                            setWeekPlan(newPlan);
                                        }}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Meals"
                                        value={day.meals}
                                        onChange={(e) => {
                                            const newPlan = [...weekPlan];
                                            newPlan[i] = { ...newPlan[i], meals: e.target.value };
                                            setWeekPlan(newPlan);
                                        }}
                                    />
                                </div>
                            ))}
                        </div>
                        <div className="popup-actions">
                            <button className="close-btn" onClick={() => setShowManagePopup(false)}>Cancel</button>
                            <button className="save-btn" onClick={saveWeekPlan}>Save</button>
                        </div>
                    </div>
                </div>
            )}

            {/* CSS */}
            <style>{`
                .dashboard-btn {
                    background: #1a1a1a;
                    color: white;
                    border: 1px solid #333;
                    border-radius: 6px;
                    padding: 0.6rem 1rem;
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    cursor: pointer;
                    transition: 0.3s;
                }
                .dashboard-btn:hover {
                    background: #fff;
                    color: #000;
                }
                .dashboard-btn.logout:hover {
                    background: #c00;
                    color: #fff;
                }
                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 1.2rem;
                }
                .stat-card {
                    background:#111;
                    border:1px solid #222;
                    border-radius:10px;
                    padding:1.5rem;
                    text-align:center;
                }
                .section-title {
                    font-size:1.6rem;
                    margin-bottom:1rem;
                    font-weight:600;
                    border-left:4px solid #fff;
                    padding-left:0.8rem;
                }
                .member-list { display:flex; flex-direction:column; gap:0.8rem; }
                .member-item { display:flex; justify-content:space-between; background:#111; padding:1rem 1.2rem; border-radius:8px; border:1px solid #222; cursor:pointer; align-items:center;}
                .member-item:hover { background:#222; }
                .popup-overlay {
                    position: fixed;
                    top:0;
                    left:0;
                    width:100%;
                    height:100%;
                    background: rgba(0,0,0,0.7);
                    display:flex;
                    justify-content:center;
                    align-items:center;
                }
                .popup {
                    background:#1a1a1a;
                    padding:2rem;
                    border-radius:10px;
                    width:400px;
                    display:flex;
                    flex-direction:column;
                    gap:1rem;
                    border:1px solid #333;
                }
                .popup input { padding:0.5rem; border-radius:6px; border:1px solid #333; background:#111; color:white; width:100%; margin-top:4px; }
                .close-btn { background:#666; padding:0.7rem 1.2rem; border-radius:6px; border:none; cursor:pointer; color:white; }
                .save-btn { background:green; padding:0.7rem 1.2rem; border-radius:6px; border:none; cursor:pointer; color:white; }
                    .manage-popup {
        max-height: 80vh;
        overflow-y: auto;
    }
    .week-scroll {
        display: flex;
        flex-direction: column;
        gap: 0.8rem;
        padding-right: 5px; /* scroll alanı için */
    }
    .day-item input {
        width: 100%;
        margin-top: 4px;
        padding: 0.5rem;
        border-radius: 6px;
        border: 1px solid #333;
        background: #111;
        color: white;
    }
    .popup-actions {
        display: flex;
        justify-content: space-between;
        margin-top: 1rem;
        gap: 0.5rem;
    }
        @media (max-width: 500px) {
            #trainer-header {
                flex-direction: column;
            }
        }
            `}</style>
        </div>
    );
};

export default PTDashboard;
