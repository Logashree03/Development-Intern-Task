import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';
import './App.css';
import picOne from './assets/03.png';
import useCountUp from './hooks/useCountUp';

const statCards = [
  { title: 'Open Requests', value: 18, unit: '' },
  { title: 'Resolved This Month', value: 42, unit: '' },
  { title: 'Avg. Response Time', value: 2.4, unit: 'h' },
  { title: 'Satisfaction Score', value: 93, unit: '%' },
];

const recentActivity = [
  { id: 1, title: 'Critical Services', status: 'Waiting', category: 'Delayed requests needing immediate action.', time: '2m ago' },
  { id: 2, title: 'Active Services', status: 'In progress', category: 'Currently in progress.', time: '1h ago' },
  { id: 3, title: 'Pending Services', status: 'Waiting', category: 'Waiting for approval or response.', time: '3h ago' },
  { id: 4, title: 'Completed Services', status: 'Completed', category: 'Successfully finished tasks.', time: '5h ago' },
  { id: 5, title: 'Performance Overview', status: 'Completed', category: 'Overall system health & trends.', time: '8h ago' },
];

const weeklyVolume = [
  { day: 'Mon', requests: 12 },
  { day: 'Tue', requests: 18 },
  { day: 'Wed', requests: 10 },
  { day: 'Thu', requests: 14 },
  { day: 'Fri', requests: 20 },
  { day: 'Sat', requests: 8 },
  { day: 'Sun', requests: 16 },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 160, damping: 18 } },
};

const feedVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.35 } },
};

const statusClass = status => {
  if (status === 'Completed') return 'badge completed';
  if (status === 'In progress') return 'badge progress';
  return 'badge waiting';
};

function StatCard({ title, value, unit }) {
  const count = useCountUp(value);
  return (
    <motion.div className="stat-card" variants={cardVariants}>
      <div className="stat-label">{title}</div>
      <div className="stat-value">
        {count}
        <span>{unit}</span>
      </div>
    </motion.div>
  );
}

function App() {
  const [apidata, setApidata] = useState({});
  const [paletteNames, setPaletteNames] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isQuickOpen, setIsQuickOpen] = useState(false);

  useEffect(() => {
    fetch('https://dummyjson.com/c/b9c6-f204-4c06-bec7')
      .then(res => res.json())
      .then(data => {
        setApidata(data);
        setPaletteNames(Object.keys(data));
      })
      .catch(err => console.error(err));
  }, []);

  const prevColor = () => {
    setCurrentIndex(prev => (prev === 0 ? paletteNames.length - 1 : prev - 1));
  };

  const nextColor = () => {
    setCurrentIndex(prev => (prev === paletteNames.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="container">
      <div className="navbar">
        <h1 className="main-logo">COLORIT</h1>
        <div>
          <ul className="header">
            <li> <a className="nav-link" href="#home">HOME</a> </li>
            <li> <a className="nav-link" href="#service-link ">SERVICE</a> </li>
            <li>TEMPLATE</li>
          </ul>
        </div>
      </div>

      <section id="home" className="dashboard-page">
        <div className="dashboard-top">
          <div>
            <h2>Business Owner Dashboard - Service Status by Color </h2>
            <p>Each color represents the real-time health of your service operations.</p>
          </div>
          <button className="primary-action" onClick={() => setIsQuickOpen(true)}>
            + New Request
          </button>
        </div>

        <motion.div className="stats-grid" initial="hidden" animate="visible" variants={containerVariants}>
          <AnimatePresence>
            {statCards.map(stat => (
              <StatCard key={stat.title} title={stat.title} value={stat.value} unit={stat.unit} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="dashboard-widgets">
          <motion.div className="activity-card" initial="hidden" animate="visible" variants={feedVariants}>
            <div className="widget-header">
              <h3>Recent Activity</h3>
              <span>Last 5 requests</span>
            </div>
            <div className="feed-list">
              {recentActivity.map(item => (
                <motion.div key={item.id} className="feed-item" variants={itemVariants}>
                  <div>
                    <div className="feed-title">{item.title}</div>
                    <div className="feed-meta">{item.category} · {item.time}</div>
                  </div>
                  <span className={statusClass(item.status)}>{item.status}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="chart-card">
            <div className="widget-header">
              <h3>7-day Request Volume</h3>
              <span>Weekly demand</span>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={weeklyVolume} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="requests" fill="#7a8cf0" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <div id="service-link" className='box_container'>
        <div className="banner">
          <div className="left">
            <motion.h1 
              className="title"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              C<span className='logo-icon'> <img src={picOne} width={60} height={60} /></span>LORIT <span className="subtitle-brand">PALETTE</span>
            </motion.h1>
            <div className="subtitle">Color Palette is a collection of colors used together in design.</div>
            <div>
              <motion.div 
                id="darkBox" 
                className='darkbox'
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {paletteNames.length > 0 && (
                  <motion.div className="box" variants={feedVariants} initial="hidden" animate="visible">
                    {apidata[paletteNames[(currentIndex - 1 + paletteNames.length) % paletteNames.length]]?.map((clr, i) => (
                      <motion.div 
                        key={i} 
                        className="circle" 
                        style={{ backgroundColor: clr.hex }}
                        variants={itemVariants}
                        whileHover={{ scale: 1.15, rotate: 10 }}
                      ></motion.div>
                    ))}
                  </motion.div>
                )}
              </motion.div>
            </div>
            <div className='bot'>
              <button className="btn" onClick={prevColor}>⬅ Previous</button>
              <button className="btn" onClick={nextColor}>Next ➡</button>
            </div>
          </div>

          <div className="right">
            {apidata[paletteNames[currentIndex]]?.map((test, i) => (
              <div key={i} className="card-content" style={{ backgroundColor: test.hex }}>
                <h2>{test.name}</h2>
                <h2 className='index'>{test.id}</h2>
              </div>
            ))}
          </div>
        </div>

        <motion.div 
          className="Color_pale"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div id="activeColor" className="palette">
            {apidata[paletteNames[currentIndex]]?.map((test, i) => (
              <motion.div 
                key={i} 
                className="right_circle" 
                style={{ backgroundColor: test.hex }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: -10 }}
              >
                <span>{test.hex}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {isQuickOpen && (
          <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="slide-panel" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 160, damping: 20 }}>
              <div className="panel-header">
                <h3>Create New Request</h3>
                <button className="close-btn" onClick={() => setIsQuickOpen(false)}>✕</button>
              </div>
              <div className="panel-body">
                <label>Request title</label>
                <input type="text" placeholder="Enter request title" />
                <label>Category</label>
                <select>
                  <option>Critical Services</option>
                  <option>Active Services</option>
                  <option>Pending Services</option>
                  <option>Completed Services</option>
                </select>
                <label>Details</label>
                <textarea placeholder="Describe the request" rows="5" />
                <button className="primary-action">Submit request</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
