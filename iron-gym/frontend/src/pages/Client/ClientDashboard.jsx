import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    FaUserEdit,
    FaDumbbell,
    FaUtensils,
    FaExchangeAlt,
    FaSignOutAlt,
} from "react-icons/fa";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { collection, doc, getDoc, addDoc, updateDoc } from "firebase/firestore";
import { db, storage } from "../../../firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import profileImg from "../../assets/trainer.png";

const ClientDashboard = () => {
    const [user, setUser] = useState(null);
    const [weekPlan, setWeekPlan] = useState([]);
    const [loading, setLoading] = useState(true);
    const [trainerName, setTrainerName] = useState("");
    const [showTrainerPopup, setShowTrainerPopup] = useState(false);
    const [trainerMessage, setTrainerMessage] = useState("");
    const [editing, setEditing] = useState(false);
    const [editedName, setEditedName] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    // Günün indexi
    const todayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1; // Sunday=0, biz Monday=0 yaptık

    // Bugünün planları
    const todayWorkout = weekPlan[todayIndex]?.workout || "Rest";
    const todayMeals = weekPlan[todayIndex]?.meals || "No meals planned";


    // 🔹 Days of the week
    const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

    // 🔹 Weekly performance hesaplama
    const calculateWeeklyPerformance = (sessions) => {
        const today = new Date();
        const firstDayOfWeek = new Date(today);
        firstDayOfWeek.setDate(today.getDate() - today.getDay() + 1); // Monday
        firstDayOfWeek.setHours(0, 0, 0, 0);

        return daysOfWeek.map((day, i) => {
            const dayStart = new Date(firstDayOfWeek);
            dayStart.setDate(dayStart.getDate() + i);
            dayStart.setHours(0, 0, 0, 0);

            const dayEnd = new Date(dayStart);
            dayEnd.setHours(23, 59, 59, 999);

            const totalMillis = sessions.reduce((acc, s) => {
                if (!s.checkIn || !s.checkOut) return acc;

                let checkIn = s.checkIn;
                let checkOut = s.checkOut;

                // Firestore timestamp ise .toDate() ile dönüştür
                if (checkIn.toDate) checkIn = checkIn.toDate();
                else checkIn = new Date(checkIn);

                if (checkOut.toDate) checkOut = checkOut.toDate();
                else checkOut = new Date(checkOut);

                if (checkIn >= dayStart && checkOut <= dayEnd) {
                    return acc + (checkOut - checkIn);
                }

                return acc;
            }, 0);

            const totalHours = +(totalMillis / 3600000).toFixed(2);
            return { day: daysOfWeek[i], progress: totalHours };
        });
    };

    useEffect(() => {
        const fetchUser = async () => {
            const currentUser = localStorage.getItem("currentUser");
            if (!currentUser) {
                setLoading(false);
                return;
            }
            const userData = JSON.parse(currentUser);
            setUser(userData);

            try {
                const userDoc = await getDoc(doc(db, "users", userData.uid));
                if (userDoc.exists()) {
                    const data = userDoc.data();
                    setWeekPlan(data.weekPlan || []);
                    if (data.trainerId) {
                        const trainerDoc = await getDoc(doc(db, "users", data.trainerId));
                        if (trainerDoc.exists()) setTrainerName(trainerDoc.data().name);
                    }
                    // Weekly performance
                    const weeklyPerformance = calculateWeeklyPerformance(data.sessions || []);
                    setUser(prev => ({ ...prev, performance: weeklyPerformance }));
                }
            } catch (err) {
                console.error("Error fetching user data:", err);
            }

            setLoading(false);
        };

        fetchUser();
    }, []);

    if (loading) return <div style={{ color: "#fff" }}>Loading...</div>;
    if (!user) return <div style={{ color: "#fff" }}>User not found</div>;

    const sendTrainerRequest = async () => {
        if (!trainerMessage) return alert("Please write a message.");
        try {
            await addDoc(collection(db, "messages"), {
                fromClientId: user.uid,
                clientName: user.name,
                message: trainerMessage,
                createdAt: new Date(),
                type: "trainerRequest",
            });
            setTrainerMessage("");
            setShowTrainerPopup(false);
            alert("Your request has been sent to the admin!");
        } catch (err) {
            console.error("Error sending trainer request:", err);
            alert("Failed to send request: " + err.message);
        }
    };

    const handleEditSave = async () => {
        if (!user) return;
        let photoUrl = user.photoURL || profileImg;

        try {
            if (selectedFile) {
                const storageRef = ref(storage, `profile_photos/${user.uid}`);
                const snapshot = await uploadBytes(storageRef, selectedFile);
                photoUrl = await getDownloadURL(snapshot.ref);
            }

            await updateDoc(doc(db, "users", user.uid), {
                name: editedName,
                photoURL: photoUrl
            });

            setUser(prev => ({ ...prev, name: editedName, photoURL: photoUrl }));
            setEditing(false);
            setSelectedFile(null);
        } catch (err) {
            console.error("Error updating profile:", err);
            alert("Failed to save changes: " + err.message);
        }
    };

    const formatJoinDate = (joinedAt) => {
        if (!joinedAt) return "N/A";
        try {
            let dateObj;
            if (joinedAt.seconds) dateObj = new Date(joinedAt.seconds * 1000);
            else dateObj = new Date(joinedAt);
            return isNaN(dateObj) ? "N/A" : dateObj.toLocaleDateString();
        } catch {
            return "N/A";
        }
    };

    return (
        <div className="dashboard-container">
            <motion.div className="dashboard-main" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
                {/* Header */}
                <div className="dashboard-header">
                    <div className="profile-info">
                        <img src={user.photoURL || profileImg} alt="Profile" className="profile-img" />
                        <div>
                            <h1>Welcome, <span>{user.name || "Iron Member"}</span></h1>
                            <p>Active since {formatJoinDate(user.joinedAt)}</p>
                        </div>
                    </div>
                    <div className="dashboard-buttons">
                        <button className="dashboard-btn" onClick={() => { setEditing(true); setEditedName(user.name); }}><FaUserEdit /> Edit</button>
                        <button className="dashboard-btn" onClick={() => setShowTrainerPopup(true)}><FaExchangeAlt /> Trainer</button>
                        <button onClick={() => { localStorage.removeItem("currentUser"); window.location.href = "/login"; }} className="dashboard-btn logout"><FaSignOutAlt /> Log Out</button>
                    </div>
                </div>

                {/* Bugünün Planı */}
                <section style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }}>
                    <div style={{
                        flex: 1,
                        backgroundColor: "green",
                        padding: "1rem",
                        borderRadius: "10px",
                        color: "#fff",
                        textAlign: "center"
                    }}>
                        <h3>Today's Workout</h3>
                        <p>{todayWorkout}</p>
                    </div>
                    <div style={{
                        flex: 1,
                        backgroundColor: "green",
                        padding: "1rem",
                        borderRadius: "10px",
                        color: "#fff",
                        textAlign: "center"
                    }}>
                        <h3>Today's Meals</h3>
                        <p>{todayMeals}</p>
                    </div>
                </section>

                {/* Membership Overview */}
                <section>
                    <h2 className="section-title">💪 Membership Overview</h2>
                    <div className="stats-grid">
                        <div className="stat-card">
                            <h3>Membership Duration</h3>
                            <p>{user.membershipDays || "N/A"} days</p>
                        </div>
                        <div className="stat-card">
                            <h3>Trainer</h3>
                            <p>{trainerName || "Not assigned"}</p>
                        </div>
                    </div>
                </section>

                {/* Weekly Performance */}
                <section>
                    <h2 className="section-title">📈 Weekly Performance</h2>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={250}>
                            <LineChart data={user.performance || []}>
                                <XAxis dataKey="day" stroke="#aaa" />
                                <YAxis stroke="#aaa" />
                                <Tooltip />
                                <Line type="monotone" dataKey="progress" stroke="#fff" strokeWidth={2} dot={{ fill: "#fff" }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </section>

                {/* Workout Plan */}
                <section>
                    <h2 className="section-title">🏋️ Workout Plan (7 Days)</h2>
                    <div className="grid-plan">
                        {daysOfWeek.map((day, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }} className="plan-card">
                                <FaDumbbell style={{ fontSize: "1.5rem" }} />
                                <h4>{day}</h4>
                                <p>{weekPlan[i]?.workout || "-"}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Nutrition Plan */}
                <section>
                    <h2 className="section-title">🥗 Nutrition Plan (7 Days)</h2>
                    <div className="grid-plan">
                        {daysOfWeek.map((day, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }} className="plan-card">
                                <FaUtensils style={{ fontSize: "1.5rem" }} />
                                <h4>{day}</h4>
                                <p>{weekPlan[i]?.meals || "-"}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>
            </motion.div>

            {/* Trainer Request Popup */}
            {showTrainerPopup && (
                <div className="popup-overlay">
                    <div className="popup scrollable-popup">
                        <h2>Request Trainer Change</h2>
                        <textarea
                            placeholder="Write your message to the admin..."
                            value={trainerMessage}
                            onChange={(e) => setTrainerMessage(e.target.value)}
                            rows={5}
                        />
                        <div className="popup-actions">
                            <button onClick={() => setShowTrainerPopup(false)} className="close-btn">Cancel</button>
                            <button onClick={sendTrainerRequest} className="save-btn">Send</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Profile Popup */}
            {editing && (
                <div className="popup-overlay">
                    <div className="popup scrollable-popup">
                        <h2>Edit Profile</h2>
                        <input
                            type="text"
                            value={editedName}
                            onChange={(e) => setEditedName(e.target.value)}
                            placeholder="Your Name"
                        />
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setSelectedFile(e.target.files[0])}
                        />
                        <div className="popup-actions">
                            <button onClick={() => setEditing(false)} className="close-btn">Cancel</button>
                            <button onClick={handleEditSave} className="save-btn">Save</button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                .dashboard-container { min-height:100vh; background-color:#0a0a0a; color:#fff; overflow:auto; display:flex; justify-content:center; align-items:flex-start; padding:3rem 2rem;}
                .dashboard-main { width:100%; max-width:1200px; display:flex; flex-direction:column; gap:2.5rem;}
                .dashboard-header { display:flex; flex-direction: column; justify-content:space-between; align-items:center;}
                .profile-info { display:flex; align-items:center; gap:1rem; font-size:1.8rem;}
                .profile-img { width:90px; height:90px; border-radius:50%; border:2px solid #fff; object-fit:cover;}
                .dashboard-header h1 span { color:#aaa;}
                .dashboard-header p { color:#777; font-size:.9rem;}
                .dashboard-buttons { display:flex; gap:1rem;}
                .dashboard-btn {background:#1a1a1a; color:white; border:1px solid #333; border-radius:6px; padding:0.6rem 1rem; font-weight:600; display:flex; align-items:center; gap:0.5rem; cursor:pointer; transition:0.3s;}
                .dashboard-btn:hover { background:#fff; color:#000;}
                .dashboard-btn.logout:hover { background:#c00; color:#fff;}
                .section-title { font-size:1.6rem; margin-bottom:1rem; font-weight:600; border-left:4px solid #fff; padding-left:0.8rem;}
                .stats-grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:1.2rem;}
                .stat-card { background:#111; border:1px solid #222; border-radius:10px; padding:1.5rem; text-align:center;}
                .chart-container { background:#111; border-radius:10px; padding:1rem; border:1px solid #222;}
                .grid-plan { display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:1rem;}
                .plan-card { background:#111; border:1px solid #222; border-radius:10px; padding:1.2rem; text-align:center; transition:0.3s;}
                .plan-card:hover { background:#fff; color:#000;}
                .popup-overlay { position: fixed; top: 0; left:0; width:100%; height:100%; background: rgba(0,0,0,0.7); display:flex; justify-content:center; align-items:center; z-index:1000;}
                .popup { background: #1a1a1a; padding: 2rem; border-radius: 10px; width: 400px; display:flex; flex-direction:column; gap:1rem; border:1px solid #333; max-height:80vh; overflow-y:auto; }
                .popup textarea, .popup input[type="text"], .popup input[type="file"] { padding: 0.7rem; border-radius:6px; border: 1px solid #333; background: #111; color:#fff; resize:vertical; }
                .popup-actions { display:flex; justify-content:space-between; margin-top:1rem; }
                .close-btn { background:#666; padding:0.7rem 1.2rem; border-radius:6px; border:none; cursor:pointer; color:white; }
                .save-btn { background:green; padding:0.7rem 1.2rem; border-radius:6px; border:none; cursor:pointer; color:white; }
                @media (max-width: 600px) {.profile-info{font-size:unset !important;}}
            `}</style>
        </div>
    );
};

export default ClientDashboard;
