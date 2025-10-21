import React, { useState, useEffect } from 'react';
import { TrendingUp, Activity, Terminal, Database, Zap, ChevronRight, Play, Pause, Settings, Bell, Download, RefreshCw, Trash2, ExternalLink, BarChart2, Shield, Cpu, Twitter, Send, Mail, FileText, Lock, Unlock, Eye, Filter, Check, X } from 'lucide-react';
import './App.css';

export default function App() {
  const [uptime, setUptime] = useState(99.9);
  const [operations, setOperations] = useState(1584);
  const [activeNodes, setActiveNodes] = useState(52);
  const [terminalPaused, setTerminalPaused] = useState(false);
  const [tradingActive, setTradingActive] = useState(true);
  const [notifications, setNotifications] = useState(3);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', content: null });
  const [logs, setLogs] = useState([
    { time: '12:34:15', msg: 'AUREN system initialized', type: 'success' },
    { time: '12:34:16', msg: 'Loading neural network modules...', type: 'warning' },
    { time: '12:34:18', msg: 'AI model loaded successfully', type: 'success' },
    { time: '12:34:19', msg: 'Connecting to Solana mainnet...', type: 'warning' },
    { time: '12:34:20', msg: 'Connection established', type: 'success' },
    { time: '12:34:22', msg: 'Analyzing market conditions...', type: 'info' },
    { time: '12:34:25', msg: 'Trade executed: BUY 0.052 SOL', type: 'success' },
    { time: '12:34:26', msg: 'Transaction confirmed', type: 'warning' },
    { time: '12:34:28', msg: 'Trade executed: SELL 0.049 SOL', type: 'success' },
    { time: '12:34:29', msg: 'Profit calculated: +0.0005 SOL', type: 'warning' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setOperations(prev => prev + Math.floor(Math.random() * 3));
      
      if (!terminalPaused) {
        const newLog = {
          time: new Date().toLocaleTimeString(),
          msg: getRandomLog(),
          type: ['success', 'warning', 'info'][Math.floor(Math.random() * 3)]
        };
        setLogs(prev => [...prev.slice(-9), newLog]);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [terminalPaused]);

  useEffect(() => {
    if (showNotification) {
      const timer = setTimeout(() => setShowNotification(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showNotification]);

  const getRandomLog = () => {
    const messages = [
      'Pattern recognition active',
      'Market analysis complete',
      'Trade opportunity detected',
      'Risk assessment: LOW',
      'Node synchronization complete',
      'Strategy optimization active',
      'Network latency: 12ms',
      'All systems operational'
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  };

  const showAlert = (message) => {
    setNotificationMsg(message);
    setShowNotification(true);
  };

  const clearLogs = () => {
    setLogs([{ time: new Date().toLocaleTimeString(), msg: 'Terminal cleared', type: 'info' }]);
    showAlert('Terminal logs cleared!');
  };

  const downloadLogs = () => {
    const logsText = logs.map(log => `[${log.time}] > ${log.msg}`).join('\n');
    const blob = new Blob([logsText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'auren-logs.txt';
    a.click();
    showAlert('Logs downloaded successfully!');
  };

  const refreshData = () => {
    setOperations(prev => prev + Math.floor(Math.random() * 20));
    setActiveNodes(prev => prev + Math.floor(Math.random() * 5) - 2);
    showAlert('Data refreshed!');
  };

  const toggleTrading = () => {
    setTradingActive(!tradingActive);
    showAlert(tradingActive ? 'Trading paused!' : 'Trading activated!');
  };

  const openSettings = () => showAlert('Opening settings panel...');
  const checkNotifications = () => {
    setNotifications(0);
    showAlert('You have 3 new notifications: System update available, Trade completed, New node connected');
  };
  const openSocial = (platform) => {
    showAlert(`Opening ${platform}...`);
    window.open(`https://${platform}.com`, '_blank');
  };
  const quickTrade = () => showAlert('Quick Trade mode activated!');
  const openAnalytics = () => showAlert('Opening analytics dashboard...');
  const openSecurity = () => showAlert('Security settings panel opened.');
  const openAISettings = () => showAlert('AI configuration panel opened.');
  const exportData = () => showAlert('Exporting network statistics...');
  const connectWallet = () => showAlert('Connecting to Solana wallet...');
  const openDocs = () => showAlert('Opening documentation...');
  const contactUs = () => showAlert('Opening contact form...');

  const viewDetails = (type) => {
    let content;
    let title;

    if (type === 'network status') {
      title = 'NETWORK STATUS DETAILS';
      content = (
        <div className="modal-info">
          <div className="info-row">
            <span className="info-label">Total Active Nodes:</span>
            <span className="info-value">{activeNodes}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Node Distribution:</span>
            <span className="info-value">Global</span>
          </div>
          <div className="info-row">
            <span className="info-label">Average Response Time:</span>
            <span className="info-value">23ms</span>
          </div>
          <div className="info-row">
            <span className="info-label">Network Health:</span>
            <span className="info-value success">Excellent</span>
          </div>
          <div className="info-row">
            <span className="info-label">Bandwidth Usage:</span>
            <span className="info-value">847 MB/s</span>
          </div>
          <div className="info-row">
            <span className="info-label">Peak Capacity:</span>
            <span className="info-value">2.4 GB/s</span>
          </div>
          <div className="info-row">
            <span className="info-label">Last Health Check:</span>
            <span className="info-value">2 minutes ago</span>
          </div>
        </div>
      );
    } else if (type === 'operations history') {
      title = 'OPERATIONS HISTORY';
      content = (
        <div className="modal-info">
          <div className="history-item">
            <span className="history-time">10:45:23</span>
            <span className="history-action success">Trade Executed</span>
            <span className="history-detail">BUY 0.052 SOL - Profit: +$2.47</span>
          </div>
          <div className="history-item">
            <span className="history-time">10:42:11</span>
            <span className="history-action success">Trade Executed</span>
            <span className="history-detail">SELL 0.048 SOL - Profit: +$1.93</span>
          </div>
          <div className="history-item">
            <span className="history-time">10:39:45</span>
            <span className="history-action warning">Analysis Complete</span>
            <span className="history-detail">Market opportunity detected</span>
          </div>
          <div className="history-item">
            <span className="history-time">10:35:12</span>
            <span className="history-action success">Trade Executed</span>
            <span className="history-detail">BUY 0.041 SOL - Profit: +$1.84</span>
          </div>
          <div className="history-item">
            <span className="history-time">10:31:08</span>
            <span className="history-action info">System Update</span>
            <span className="history-detail">AI model optimized</span>
          </div>
          <div className="info-summary">
            <div className="summary-stat">
              <span className="summary-label">Total Operations Today:</span>
              <span className="summary-value">{operations}</span>
            </div>
            <div className="summary-stat">
              <span className="summary-label">Success Rate:</span>
              <span className="summary-value success">97.3%</span>
            </div>
          </div>
        </div>
      );
    } else if (type === 'status report') {
      title = 'SYSTEM STATUS REPORT';
      content = (
        <div className="modal-info">
          <div className="report-section">
            <h3 className="report-title">SYSTEM HEALTH</h3>
            <div className="info-row">
              <span className="info-label">Uptime:</span>
              <span className="info-value success">{uptime}%</span>
            </div>
            <div className="info-row">
              <span className="info-label">CPU Usage:</span>
              <span className="info-value">42%</span>
            </div>
            <div className="info-row">
              <span className="info-label">Memory Usage:</span>
              <span className="info-value">3.2 GB / 8 GB</span>
            </div>
          </div>
          <div className="report-section">
            <h3 className="report-title">PERFORMANCE METRICS</h3>
            <div className="info-row">
              <span className="info-label">API Response Time:</span>
              <span className="info-value">47ms</span>
            </div>
            <div className="info-row">
              <span className="info-label">Database Queries/sec:</span>
              <span className="info-value">1,247</span>
            </div>
            <div className="info-row">
              <span className="info-label">Error Rate:</span>
              <span className="info-value success">0.02%</span>
            </div>
          </div>
          <div className="report-section">
            <h3 className="report-title">RECENT INCIDENTS</h3>
            <div className="info-row">
              <span className="info-value success">No incidents reported in the last 30 days</span>
            </div>
          </div>
        </div>
      );
    }

    setModalContent({ title, content });
    setShowModal(true);
  };

  return (
    <div className="app">
      {showNotification && (
        <div className="notification-toast">
          <Check size={20} />
          <span>{notificationMsg}</span>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{modalContent.title}</h2>
              <button onClick={() => setShowModal(false)} className="modal-close">
                <X size={24} />
              </button>
            </div>
            <div className="modal-body">
              {modalContent.content}
            </div>
          </div>
        </div>
      )}

      <div className="background-gradient">
        <div className="gradient-orb gradient-orb-1"></div>
        <div className="gradient-orb gradient-orb-2"></div>
      </div>

      <header className="header">
        <div className="container">
          <div className="header-top">
            <div className="header-left">
              <button onClick={openSettings} className="icon-btn">
                <Settings size={20} />
              </button>
              <button onClick={checkNotifications} className="icon-btn notification-btn">
                <Bell size={20} />
                {notifications > 0 && <span className="badge">{notifications}</span>}
              </button>
            </div>

            <div className="header-right">
              <button onClick={() => openSocial('twitter')} className="text-btn">
                <Twitter size={16} />
                <span>TWITTER</span>
              </button>
              <button onClick={() => openSocial('t.me')} className="text-btn">
                <Send size={16} />
                <span>TELEGRAM</span>
              </button>
              <button onClick={openDocs} className="text-btn">
                <FileText size={16} />
                <span>DOCS</span>
              </button>
            </div>
          </div>

          <div className="header-center">
            <h1 className="main-title">AUREN</h1>
            <p className="subtitle">AUTONOMOUS INTELLIGENCE PROTOCOL</p>
          </div>

          <div className="status-bar">
            <div className="status-item">
              <div className="status-dot"></div>
              <span>ONLINE</span>
            </div>
            <div className="status-item">
              <span>{uptime}% UPTIME</span>
            </div>
            <div className="status-item">
              <span>{operations} OPERATIONS</span>
            </div>
            <div className="status-item">
              <span>{activeNodes} NODES ACTIVE</span>
            </div>
            <button onClick={toggleTrading} className={`status-item status-toggle ${tradingActive ? 'active' : 'paused'}`}>
              {tradingActive ? <Unlock size={16} /> : <Lock size={16} />}
              <span>{tradingActive ? 'TRADING ACTIVE' : 'TRADING PAUSED'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          <div className="quick-actions">
            <button onClick={quickTrade} className="btn btn-primary">
              <Zap size={20} />
              QUICK TRADE
            </button>
            <button onClick={openAnalytics} className="btn btn-secondary">
              <BarChart2 size={20} />
              ANALYTICS
            </button>
            <button onClick={openSecurity} className="btn btn-secondary">
              <Shield size={20} />
              SECURITY
            </button>
            <button onClick={openAISettings} className="btn btn-secondary">
              <Cpu size={20} />
              AI SETTINGS
            </button>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-label">NETWORK STATUS</span>
                <Activity size={20} />
              </div>
              <div className="stat-value">{activeNodes}</div>
              <div className="stat-description">ACTIVE NODES</div>
              <div className="stat-trend">
                <TrendingUp size={16} className="trend-icon" />
                <span className="trend-text">+8% from last hour</span>
              </div>
              <button onClick={() => viewDetails('network status')} className="btn btn-small">
                <Eye size={16} />
                VIEW DETAILS
              </button>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-label">OPERATIONS</span>
                <Zap size={20} />
              </div>
              <div className="stat-value">{operations.toLocaleString()}</div>
              <div className="stat-description">TOTAL PROCESSED</div>
              <div className="stat-trend">
                <TrendingUp size={16} className="trend-icon" />
                <span className="trend-text">+142 in last 5min</span>
              </div>
              <button onClick={() => viewDetails('operations history')} className="btn btn-small">
                <BarChart2 size={16} />
                VIEW HISTORY
              </button>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-label">SYSTEM UPTIME</span>
                <Database size={20} />
              </div>
              <div className="stat-value">{uptime}%</div>
              <div className="stat-description">RELIABILITY INDEX</div>
              <div className="stat-trend">
                <TrendingUp size={16} className="trend-icon" />
                <span className="trend-text">OPTIMAL</span>
              </div>
              <button onClick={() => viewDetails('status report')} className="btn btn-small">
                <Shield size={16} />
                STATUS REPORT
              </button>
            </div>
          </div>

          <div className="dashboard-grid">
            <div className="panel terminal-panel">
              <div className="panel-header">
                <div className="panel-title">
                  <Terminal size={20} />
                  <span>SYSTEM TERMINAL</span>
                </div>
                <div className="panel-controls">
                  <button onClick={() => setTerminalPaused(!terminalPaused)} className="icon-btn">
                    {terminalPaused ? <Play size={16} /> : <Pause size={16} />}
                  </button>
                  <button onClick={clearLogs} className="icon-btn">
                    <Trash2 size={16} />
                  </button>
                  <button onClick={downloadLogs} className="icon-btn">
                    <Download size={16} />
                  </button>
                  <button onClick={refreshData} className="icon-btn">
                    <RefreshCw size={16} />
                  </button>
                </div>
              </div>
              <div className="terminal-content">
                {logs.map((log, i) => (
                  <div key={i} className={`log-line ${log.type} ${i === logs.length - 1 ? 'latest' : ''}`}>
                    [{log.time}] &gt; {log.msg}
                  </div>
                ))}
              </div>
            </div>

            <div className="panel analytics-panel">
              <div className="panel-header">
                <div className="panel-title">
                  <Activity size={20} />
                  <span>PERFORMANCE ANALYTICS</span>
                </div>
                <div className="panel-controls">
                  <button onClick={() => showAlert('Applying filters...')} className="icon-btn">
                    <Filter size={16} />
                  </button>
                  <button onClick={() => showAlert('Downloading analytics data...')} className="icon-btn">
                    <Download size={16} />
                  </button>
                </div>
              </div>
              <div className="analytics-content">
                {[
                  { label: '7-Day ROI', value: '+27.3%', type: 'positive' },
                  { label: '30-Day ROI', value: '+94.7%', type: 'positive' },
                  { label: 'Total Trades (24h)', value: '412', type: 'neutral' },
                  { label: 'Win Rate', value: '71.2%', type: 'positive' },
                  { label: 'Max Drawdown', value: '-2.8%', type: 'negative' },
                  { label: 'Sharpe Ratio', value: '3.12', type: 'positive' },
                  { label: 'Active Strategies', value: '8', type: 'neutral' }
                ].map((stat, i) => (
                  <div key={i} className="analytics-row">
                    <span className="analytics-label">{stat.label}</span>
                    <div className="analytics-value-group">
                      <span className={`analytics-value ${stat.type}`}>{stat.value}</span>
                      <button onClick={() => showAlert(`Viewing detailed ${stat.label} breakdown...`)} className="icon-btn-small">
                        <ExternalLink size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="network-stats-panel">
            <div className="panel-header">
              <div className="panel-title">
                <Database size={20} />
                <span>NETWORK STATISTICS</span>
              </div>
              <div className="panel-controls">
                <button onClick={refreshData} className="text-btn-small">
                  <RefreshCw size={12} />
                  REFRESH
                </button>
                <button onClick={exportData} className="text-btn-small">
                  <Download size={12} />
                  EXPORT
                </button>
              </div>
            </div>
            <div className="network-stats-grid">
              {[
                { label: 'TOTAL VOLUME', value: '847.3 SOL', Icon: Database },
                { label: 'ACTIVE USERS', value: '1,249', Icon: Activity },
                { label: 'AVG RESPONSE TIME', value: '47ms', Icon: Zap },
                { label: 'SUCCESS RATE', value: '98.7%', Icon: Shield, highlight: true }
              ].map((stat, i) => (
                <div key={i} className="network-stat-card">
                  <div className="network-stat-header">
                    <span className="network-stat-label">{stat.label}</span>
                    <stat.Icon size={16} />
                  </div>
                  <div className={`network-stat-value ${stat.highlight ? 'highlight' : ''}`}>
                    {stat.value}
                  </div>
                  <button onClick={() => showAlert(`Viewing ${stat.label.toLowerCase()} details...`)} className="btn btn-tiny">
                    <Eye size={12} />
                    VIEW
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="cta-section">
            <h2 className="cta-title">START TRADING WITH AUREN</h2>
            <p className="cta-subtitle">Join 1,249+ active traders leveraging AI-powered optimization</p>
            <p className="cta-description">Experience autonomous trading intelligence with proven results</p>
            <div className="cta-buttons">
              <button onClick={connectWallet} className="btn btn-cta-primary">
                <Zap size={20} />
                CONNECT & START
                <ChevronRight size={20} />
              </button>
              <button onClick={openDocs} className="btn btn-cta-secondary">
                <FileText size={20} />
                VIEW DOCUMENTATION
                <ChevronRight size={20} />
              </button>
              <button onClick={contactUs} className="btn btn-cta-secondary">
                <Mail size={20} />
                CONTACT US
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-socials">
            <button onClick={() => openSocial('twitter')} className="icon-btn">
              <Twitter size={20} />
            </button>
            <button onClick={() => openSocial('t.me')} className="icon-btn">
              <Send size={20} />
            </button>
            <button onClick={contactUs} className="icon-btn">
              <Mail size={20} />
            </button>
          </div>
          <div className="footer-text">
            <p className="footer-title">AUREN © 2025 - AUTONOMOUS INTELLIGENCE PROTOCOL</p>
            <p className="footer-subtitle">Built on Solana • Secured by Advanced AI • Community Governed</p>
          </div>
        </div>
      </footer>
    </div>
  );
}