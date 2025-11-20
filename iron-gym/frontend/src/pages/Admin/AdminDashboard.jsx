import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    FaUserShield,
    FaUsers,
    FaDumbbell,
    FaDollarSign,
    FaClipboardList,
    FaUserEdit,
    FaSignOutAlt,
    FaPlus,
    FaTrash,
    FaEdit
} from "react-icons/fa";
import {
    collection,
    getDocs,
    addDoc,
    doc,
    setDoc,
    updateDoc,
    arrayUnion,
    deleteDoc
} from "firebase/firestore";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../../firebase";
import profileImg from "../../assets/trainer.png";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminDashboard = () => {
    const [clients, setClients] = useState([]);
    const [trainers, setTrainers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [messages, setMessages] = useState([]);

    const [showPopup, setShowPopup] = useState(false);
    const [showManagePopup, setShowManagePopup] = useState(false); // Manage popup
    const [trainerName, setTrainerName] = useState("");
    const [trainerEmail, setTrainerEmail] = useState("");
    const [trainerSpecialty, setTrainerSpecialty] = useState("");
    const [trainerSalary, setTrainerSalary] = useState("");
    const [generatedPassword, setGeneratedPassword] = useState("");

    const generatePassword = () => Math.random().toString(36).slice(-10) + "A1!";

    useEffect(() => {
        const fetchData = async () => {
            try {
                const snapshot = await getDocs(collection(db, "users"));
                const allUsers = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                setClients(allUsers.filter(u => u.role === "client"));
                setTrainers(allUsers.filter(u => u.role === "pt"));

                const messagesRef = collection(db, "messages");
                const messagesSnapshot = await getDocs(messagesRef);
                setMessages(messagesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));

                setLoading(false);
            } catch (err) {
                console.error("Firestore fetch error:", err);
                toast.error("Failed to fetch data");
            }
        };
        fetchData();
    }, []);

    const createTrainer = async () => {
        try {
            if (!trainerName || !trainerEmail || !trainerSpecialty || !trainerSalary) {
                toast.warning("Please fill all fields");
                return;
            }
            const password = generatedPassword || generatePassword();
            setGeneratedPassword(password);

            const userCredential = await createUserWithEmailAndPassword(auth, trainerEmail, password);
            const uid = userCredential.user.uid;

            await setDoc(doc(db, "users", uid), {
                uid,
                name: trainerName,
                email: trainerEmail,
                role: "pt",
                specialty: trainerSpecialty,
                salary: trainerSalary,
                joinedAt: new Date(),
                membershipDays: 0,
                workoutPlan: null,
                nutritionPlan: null,
                clients: []
            });

            toast.success(`Trainer created: ${trainerName}`);

            setTrainers(prev => [
                ...prev,
                { uid, name: trainerName, email: trainerEmail, role: "pt", specialty: trainerSpecialty, salary: trainerSalary, clients: [] }
            ]);

            setTrainerName(""); setTrainerEmail(""); setTrainerSpecialty(""); setTrainerSalary(""); setGeneratedPassword(""); setShowPopup(false);

        } catch (err) {
            console.error(err);
            toast.error("Failed to create trainer");
        }
    };

    const deleteMessage = async (msgId) => {
        try {
            await deleteDoc(doc(db, "messages", msgId));
            setMessages(prev => prev.filter(m => m.id !== msgId));
            toast.success("Message deleted");
        } catch (err) {
            console.error(err);
            toast.error("Failed to delete message");
        }
    };

    const assignTrainerToClient = async (clientId, trainerId) => {
        try {
            await updateDoc(doc(db, "users", clientId), { trainerId });
            await updateDoc(doc(db, "users", trainerId), { clients: arrayUnion(clientId) });

            setClients(prev => prev.map(c => c.id === clientId ? { ...c, trainerId } : c));
            setTrainers(prev => prev.map(t => t.uid === trainerId ? { ...t, clients: t.clients ? [...t.clients, clientId] : [clientId] } : t));

            toast.success("Trainer assigned successfully!");
        } catch (err) {
            console.error(err);
            toast.error("Failed to assign trainer");
        }
    };

    const fireTrainer = async (trainerId) => {
        try {
            await deleteDoc(doc(db, "users", trainerId));
            setTrainers(prev => prev.filter(t => t.uid !== trainerId));
            toast.success("Trainer fired successfully!");
        } catch (err) {
            console.error(err);
            toast.error("Failed to fire trainer");
        }
    };

    const editSalary = async (trainerId, newSalary) => {
        try {
            await updateDoc(doc(db, "users", trainerId), { salary: newSalary });
            setTrainers(prev => prev.map(t => t.uid === trainerId ? { ...t, salary: newSalary } : t));
            toast.success("Salary updated!");
        } catch (err) {
            console.error(err);
            toast.error("Failed to update salary");
        }
    };

    const userStats = [
        { title: "Total Members", value: clients.length, icon: <FaUsers /> },
        { title: "Active Memberships", value: clients.filter(c => c.membershipDays > 0).length, icon: <FaDumbbell /> },
        { title: "Total Trainers", value: trainers.length, icon: <FaUserEdit /> },
        { title: "Monthly Revenue", value: `$${clients.length * 20}`, icon: <FaDollarSign /> },
    ];

    return (
        <div style={{ minHeight: "100vh", backgroundColor: "#0a0a0a", color: "#fff", overflow: "hidden", display: "flex", justifyContent: "center", alignItems: "flex-start", padding: "3rem 2rem" }}>
            <ToastContainer />
            <motion.div style={{ width: "100%", maxWidth: "1200px", display: "flex", flexDirection: "column", gap: "2.5rem" }}>
                {/* HEADER */}
                <div id="admin-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                        <img src={profileImg} alt="Admin" style={{ width: 90, height: 90, borderRadius: "50%", border: "2px solid #fff", objectFit: "cover" }} />
                        <div id="admin-name" style={{ fontSize: "1.6em" }}>
                            <h1>Welcome, <span style={{ color: "#aaa" }}>Admin</span></h1>
                            <p style={{ color: "#777" }}>Dashboard Control Panel</p>
                        </div>
                    </div>

                    <div style={{ display: "flex", gap: "1rem" }}>
                        <button className="dashboard-btn" onClick={() => setShowManagePopup(true)}><FaClipboardList /> Manage</button>
                        <button className="dashboard-btn" onClick={() => setShowPopup(true)} style={{ background: "#0d6efd", borderColor: "#0d6efd" }}><FaPlus /> New Trainer</button>
                        <button className="dashboard-btn logout" onClick={() => { localStorage.removeItem("currentUser"); window.location.href = "/login"; }}><FaSignOutAlt /> Log Out</button>
                    </div>
                </div>

                {loading ? <h2 style={{ textAlign: "center", marginTop: "2rem", color: "#aaa" }}>Loading...</h2> : (
                    <>
                        {/* STATS */}
                        <section>
                            <h2 className="section-title">📊 Overview</h2>
                            <div className="stats-grid">{userStats.map((stat, i) => <motion.div key={i} className="stat-card">{stat.icon}<h3>{stat.title}</h3><p>{stat.value}</p></motion.div>)}</div>
                        </section>

                        {/* TRAINERS */}
                        <section>
                            <h2 className="section-title">🏋️ Trainers</h2>
                            <div className="grid-plan">{trainers.map((t, i) => <motion.div key={i} className="plan-card">
                                <h4>{t.name}</h4>
                                <p>{t.specialty || "No specialty set"}</p>
                                <p>Clients: {t.clients ? t.clients.length : 0}</p>
                            </motion.div>)}</div>
                        </section>

                        {/* CLIENTS */}
                        <section>
                            <h2 className="section-title">🧍 Members</h2>
                            <div className="member-list">{clients.map((m, i) => <motion.div key={i} className="member-item">
                                <span>{m.name}</span>
                                <span style={{ color: "#aaa" }}>Joined: {new Date(m.joinedAt._seconds * 1000).toLocaleDateString()}</span>
                                <select value={m.trainerId || ""} onChange={(e) => assignTrainerToClient(m.id, e.target.value)}>
                                    <option value="">Assign Trainer</option>
                                    {trainers.map(t => <option key={t.uid} value={t.uid}>{t.name}</option>)}
                                </select>
                            </motion.div>)}</div>
                        </section>

                        {/* MESSAGES */}
                        {messages.length !== 0 && (
                            <section>
                                <h2 className="section-title">💬 Trainer Change Requests</h2>
                                <div className="member-list">{messages.map(msg => <motion.div key={msg.id} className="member-item">
                                    <div><b>{msg.clientName}:</b> {msg.message}</div>
                                    <button onClick={() => deleteMessage(msg.id)} style={{ background: "red", color: "#fff", border: "none", padding: "0.3rem 0.6rem", borderRadius: "6px", cursor: "pointer" }}><FaTrash /></button>
                                </motion.div>)}</div>
                            </section>
                        )}
                    </>
                )}

                <footer style={{ marginTop: "2rem", textAlign: "center", fontSize: "0.9rem", color: "#666", borderTop: "1px solid #222", paddingTop: "1rem" }}>© 2025 IronGym Admin Dashboard. All Rights Reserved.</footer>
            </motion.div>

            {/* CREATE TRAINER POPUP */}
            {showPopup && (
                <div className="popup-overlay">
                    <div className="popup">
                        <h2>Create New Trainer</h2>
                        <input type="text" placeholder="Full Name" value={trainerName} onChange={(e) => setTrainerName(e.target.value)} />
                        <input type="email" placeholder="Email Address" value={trainerEmail} onChange={(e) => setTrainerEmail(e.target.value)} />
                        <input type="text" placeholder="Specialty (e.g. Strength, Cardio...)" value={trainerSpecialty} onChange={(e) => setTrainerSpecialty(e.target.value)} />
                        <input type="number" placeholder="Salary" value={trainerSalary} onChange={(e) => setTrainerSalary(e.target.value)} />
                        <button onClick={() => setGeneratedPassword(generatePassword())} className="generate-btn">Generate Password</button>
                        {generatedPassword && <p style={{ marginTop: "8px", color: "#0d6efd" }}>Generated: <b>{generatedPassword}</b></p>}
                        <div className="popup-actions">
                            <button onClick={() => setShowPopup(false)} className="close-btn">Cancel</button>
                            <button onClick={createTrainer} className="save-btn">Create</button>
                        </div>
                    </div>
                </div>
            )}

            {/* MANAGE TRAINERS POPUP */}
            {showManagePopup && (
                <div className="popup-overlay">
                    <div className="popup" style={{ maxHeight: "80vh", overflowY: "auto", width: "600px" }}>
                        <h2>Manage Trainers</h2>
                        {trainers.map(t => (
                            <div key={t.uid} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", background: "#111", padding: "1rem", borderRadius: "8px" }}>
                                <div>
                                    <p><b>{t.name}</b></p>
                                    <p>Specialty: {t.specialty}</p>
                                    <p>Salary: ${t.salary}</p>
                                    <p>Clients: {t.clients?.length || 0}</p>
                                </div>
                                <div style={{ display: "flex", gap: "0.5rem" }}>
                                    <button onClick={() => {
                                        const newSalary = prompt("Enter new salary", t.salary);
                                        if (newSalary) editSalary(t.uid, Number(newSalary));
                                    }} className="save-btn"><FaEdit /></button>
                                    <button onClick={() => fireTrainer(t.uid)} className="close-btn"><FaTrash /></button>
                                </div>
                            </div>
                        ))}
                        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "1rem" }}>
                            <button className="close-btn" onClick={() => setShowManagePopup(false)}>Close</button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                .dashboard-btn { background: #1a1a1a; color: white; border: 1px solid #333; border-radius: 6px; padding: 0.6rem 1rem; font-weight: 600; display: flex; align-items: center; gap: 0.5rem; cursor: pointer; transition: 0.3s; }
                .dashboard-btn:hover { background: #fff; color: #000; }
                .dashboard-btn.logout:hover { background: #c00; color: #fff; }
                .section-title { font-size: 1.6rem; margin-bottom: 1rem; font-weight: 600; border-left: 4px solid #fff; padding-left: 0.8rem; }
                .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.2rem; }
                .stat-card { background: #111; border: 1px solid #222; border-radius: 10px; padding: 1.5rem; text-align: center; }
                .grid-plan { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; }
                .plan-card { background: #111; border: 1px solid #222; border-radius: 10px; padding: 1.2rem; text-align: center; transition: 0.3s; }
                .member-list { display: flex; flex-direction: column; gap: 0.8rem; }
                .member-item { display: flex; justify-content: space-between; align-items: center; gap: 1rem; background: #111; padding: 1rem 1.2rem; border-radius: 8px; border: 1px solid #222; }
                .popup-overlay { position: fixed; top:0; left:0; width:100%; height:100%; background: rgba(0,0,0,0.7); display:flex; justify-content:center; align-items:center; z-index:1000; }
                .popup { background:#1a1a1a; padding:2rem; border-radius:10px; width:400px; display:flex; flex-direction:column; gap:1rem; border:1px solid #333; }
                .popup input { padding: 0.7rem; border-radius: 6px; border: 1px solid #333; background: #111; color: white; }
                .generate-btn { background: #0d6efd; padding: 0.6rem; border-radius: 6px; border: none; color: white; cursor: pointer; }
                .popup-actions { display:flex; justify-content: space-between; margin-top:1rem; }
                .close-btn { background: #666; padding: 0.7rem 1.2rem; border-radius: 6px; border: none; cursor:pointer; color:white; }
                .save-btn { background: green; padding: 0.7rem 1.2rem; border-radius:6px; border:none; cursor:pointer; color:white; }
                @media (max-width: 730px) {#admin-header { flex-direction: column; } #admin-name { font-size:1.2em !important; } }
            `}</style>
        </div>
    );
};

export default AdminDashboard;
