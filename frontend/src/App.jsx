import { useState } from "react";

import {
  Avatar,
  Button,
  Chip,
  IconButton,
  LinearProgress,
  Paper,
} from "@mui/material";

import DashboardOutlined from "@mui/icons-material/DashboardOutlined";
import ContactsOutlined from "@mui/icons-material/ContactsOutlined";
import GroupsOutlined from "@mui/icons-material/GroupsOutlined";
import CampaignOutlined from "@mui/icons-material/CampaignOutlined";
import EmailOutlined from "@mui/icons-material/EmailOutlined";
import ScheduleOutlined from "@mui/icons-material/ScheduleOutlined";
import BarChartOutlined from "@mui/icons-material/BarChartOutlined";
import AutoAwesomeOutlined from "@mui/icons-material/AutoAwesomeOutlined";
import SettingsOutlined from "@mui/icons-material/SettingsOutlined";
import NotificationsNone from "@mui/icons-material/NotificationsNone";
import Search from "@mui/icons-material/Search";
import Add from "@mui/icons-material/Add";
import MoreHoriz from "@mui/icons-material/MoreHoriz";
import TrendingUp from "@mui/icons-material/TrendingUp";
import SendOutlined from "@mui/icons-material/SendOutlined";
import DraftsOutlined from "@mui/icons-material/DraftsOutlined";
import MenuIcon from "@mui/icons-material/Menu";

import "./App.css";
import Contacts from "./components/Contacts";

// Sidebar navigation
const navigation = [
  {
    title: "OVERVIEW",
    items: [{ label: "Dashboard", icon: <DashboardOutlined /> }],
  },
  {
    title: "MARKETING",
    items: [
      { label: "Contacts", icon: <ContactsOutlined /> },
      { label: "Groups", icon: <GroupsOutlined /> },
      { label: "Campaigns", icon: <CampaignOutlined /> },
      { label: "Email Templates", icon: <EmailOutlined /> },
      { label: "Scheduled", icon: <ScheduleOutlined /> },
    ],
  },
  {
    title: "INSIGHTS",
    items: [
      { label: "Analytics", icon: <BarChartOutlined /> },
      { label: "Automation", icon: <AutoAwesomeOutlined /> },
    ],
  },
  {
    title: "PREFERENCES",
    items: [
      { label: "Settings", icon: <SettingsOutlined /> },
      { label: "Help & Support", icon: <SettingsOutlined /> },
    ],
  },
];

// Dashboard statistics (demo data)
const stats = [
  {
    label: "Total Contacts",
    value: "12,480",
    change: "+12.8%",
    description: "vs. last month",
    icon: <ContactsOutlined />,
    color: "purple",
  },
  {
    label: "Emails Sent",
    value: "48,294",
    change: "+18.2%",
    description: "vs. last month",
    icon: <SendOutlined />,
    color: "blue",
  },
  {
    label: "Open Rate",
    value: "42.8%",
    change: "+5.4%",
    description: "vs. last month",
    icon: <EmailOutlined />,
    color: "green",
  },
  {
    label: "Click Rate",
    value: "18.6%",
    change: "+2.1%",
    description: "vs. last month",
    icon: <TrendingUp />,
    color: "orange",
  },
];

// Recent campaigns (demo data)
const campaigns = [
  {
    name: "December Newsletter",
    subject: "What's new this December?",
    audience: "All Subscribers",
    sent: "4,250",
    rate: "45.2%",
    status: "Completed",
    color: "success",
  },
  {
    name: "Product Launch",
    subject: "Introducing our latest product",
    audience: "Premium Customers",
    sent: "2,840",
    rate: "38.6%",
    status: "Completed",
    color: "success",
  },
  {
    name: "Welcome Series",
    subject: "Welcome to our community!",
    audience: "New Subscribers",
    sent: "1,200",
    rate: "52.4%",
    status: "Sending",
    color: "info",
  },
  {
    name: "January Promotion",
    subject: "Special offers just for you",
    audience: "Active Customers",
    sent: "0",
    rate: "--",
    status: "Draft",
    color: "default",
  },
];

// Chart data (demo data)
const chartData = [
  { day: "Mon", value: 45 },
  { day: "Tue", value: 70 },
  { day: "Wed", value: 55 },
  { day: "Thu", value: 85 },
  { day: "Fri", value: 65 },
  { day: "Sat", value: 95 },
  { day: "Sun", value: 75 },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <EmailOutlined />
          </div>

          <span>
            MailFlow<span className="brand-dot">.</span>
          </span>
        </div>

        <div className="workspace">
          <Avatar className="workspace-avatar">V</Avatar>

          <div>
            <strong>Ventrix Workspace</strong>
            <small>Free Plan</small>
          </div>

          <MoreHoriz />
        </div>

        <div className="navigation">
          {navigation.map((section) => (
            <div className="nav-section" key={section.title}>
              <p className="nav-heading">{section.title}</p>

              {section.items.map((item) => (
                <button
                  key={item.label}
                  className={`nav-item ${
                    activePage === item.label ? "active" : ""
                  }`}
                  onClick={() => {
                    setActivePage(item.label);
                    setSidebarOpen(false);
                  }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <AutoAwesomeOutlined />

            <strong>Unlock more features</strong>

            <p>Upgrade your workspace to grow faster.</p>

            <Button fullWidth variant="contained">
              Explore Plans
            </Button>
          </div>

          <div className="profile">
            <Avatar className="profile-avatar">S</Avatar>

            <div>
              <strong>Sherwin Clitus</strong>
              <small>Administrator</small>
            </div>

            <MoreHoriz />
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">
        {/* Header */}
        <header className="topbar">
          <div className="header-left">
            <IconButton
              className="mobile-menu"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <MenuIcon />
            </IconButton>

            <div className="breadcrumb">
              <span>Workspace</span>
              <span>/</span>
              <strong>{activePage}</strong>
            </div>
          </div>

          <div className="header-actions">
            <div className="search-box">
              <Search />
              <input placeholder="Search anything..." />
              <kbd>⌘ K</kbd>
            </div>

            <IconButton className="notification-button">
              <NotificationsNone />
              <span className="notification-dot"></span>
            </IconButton>

            <Avatar className="header-avatar">S</Avatar>
          </div>
        </header>

        {/* Page content */}
        <div className="page-content">
          {activePage === "Dashboard" ? (
            <>
              {/* Dashboard heading */}
              <div className="page-heading">
                <div>
                  <p className="welcome-text">WELCOME BACK, SHERWIN 👋</p>

                  <h1>Dashboard Overview</h1>

                  <p className="page-description">
                    Here's what's happening with your email campaigns.
                  </p>
                </div>

                <Button
                  variant="contained"
                  startIcon={<Add />}
                  className="create-button"
                  onClick={() => setActivePage("Campaigns")}
                >
                  Create Campaign
                </Button>
              </div>

              {/* Statistics */}
              <div className="stats-grid">
                {stats.map((stat) => (
                  <Paper className="stat-card" key={stat.label} elevation={0}>
                    <div className="stat-top">
                      <span>{stat.label}</span>

                      <div className={`stat-icon ${stat.color}`}>
                        {stat.icon}
                      </div>
                    </div>

                    <h2>{stat.value}</h2>

                    <div className="stat-footer">
                      <span className="positive-change">
                        <TrendingUp fontSize="small" />
                        {stat.change}
                      </span>

                      <span>{stat.description}</span>
                    </div>
                  </Paper>
                ))}
              </div>

              {/* Chart and delivery overview */}
              <div className="middle-grid">
                <Paper className="chart-card" elevation={0}>
                  <div className="section-header">
                    <div>
                      <h3>Email Performance</h3>
                      <p>Campaign activity over the last 7 days</p>
                    </div>

                    <select defaultValue="7">
                      <option value="7">Last 7 days</option>
                      <option value="30">Last 30 days</option>
                    </select>
                  </div>

                  <div className="chart-summary">
                    <h2>24,580</h2>
                    <span>Emails delivered</span>
                  </div>

                  <div className="bar-chart">
                    {chartData.map((item) => (
                      <div className="bar-column" key={item.day}>
                        <div className="bar-track">
                          <div
                            className="bar"
                            style={{ height: `${item.value}%` }}
                          ></div>
                        </div>

                        <span>{item.day}</span>
                      </div>
                    ))}
                  </div>
                </Paper>

                <Paper className="delivery-card" elevation={0}>
                  <div className="section-header">
                    <div>
                      <h3>Delivery Overview</h3>
                      <p>Overall campaign performance</p>
                    </div>

                    <MoreHoriz />
                  </div>

                  <div className="delivery-score">
                    <div className="score-circle">
                      <div>
                        <strong>96.4%</strong>
                        <small>Delivered</small>
                      </div>
                    </div>
                  </div>

                  <div className="delivery-item">
                    <span>
                      <i className="legend delivered"></i>
                      Delivered
                    </span>

                    <strong>96.4%</strong>
                  </div>

                  <LinearProgress
                    variant="determinate"
                    value={96.4}
                    className="delivery-progress"
                  />

                  <div className="delivery-item">
                    <span>
                      <i className="legend bounced"></i>
                      Bounced
                    </span>

                    <strong>2.1%</strong>
                  </div>

                  <LinearProgress
                    variant="determinate"
                    value={2.1}
                    className="bounce-progress"
                  />

                  <div className="delivery-item">
                    <span>
                      <i className="legend failed"></i>
                      Failed
                    </span>

                    <strong>1.5%</strong>
                  </div>

                  <LinearProgress
                    variant="determinate"
                    value={1.5}
                    className="failed-progress"
                  />
                </Paper>
              </div>

              {/* Recent campaigns */}
              <Paper className="campaign-card" elevation={0}>
                <div className="section-header campaign-heading">
                  <div>
                    <h3>Recent Campaigns</h3>
                    <p>Monitor your latest email campaigns</p>
                  </div>

                  <Button
                    variant="outlined"
                    onClick={() => setActivePage("Campaigns")}
                  >
                    View All
                  </Button>
                </div>

                <div className="table-wrapper">
                  <table className="campaign-table">
                    <thead>
                      <tr>
                        <th>CAMPAIGN</th>
                        <th>AUDIENCE</th>
                        <th>EMAILS SENT</th>
                        <th>OPEN RATE</th>
                        <th>STATUS</th>
                        <th></th>
                      </tr>
                    </thead>

                    <tbody>
                      {campaigns.map((campaign) => (
                        <tr key={campaign.name}>
                          <td>
                            <div className="campaign-name">
                              <Avatar className="campaign-avatar">
                                <DraftsOutlined />
                              </Avatar>

                              <div>
                                <strong>{campaign.name}</strong>
                                <small>{campaign.subject}</small>
                              </div>
                            </div>
                          </td>

                          <td>{campaign.audience}</td>
                          <td>{campaign.sent}</td>
                          <td>{campaign.rate}</td>

                          <td>
                            <Chip
                              label={campaign.status}
                              color={campaign.color}
                              size="small"
                            />
                          </td>

                          <td>
                            <IconButton size="small">
                              <MoreHoriz />
                            </IconButton>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Paper>

              {/* Footer */}
              <footer className="footer">
                © 2026 MailFlow. All rights reserved.
                <span>Built for smarter email marketing.</span>
              </footer>
            </>
          ) : activePage === "Contacts" ? (
            /* Contacts page */
            <Contacts />
          ) : (
            /* Other pages - temporary placeholders */
            <div className="placeholder-page">
              <div className="placeholder-icon">
                <EmailOutlined />
              </div>

              <h1>{activePage}</h1>

              <p>
                The {activePage.toLowerCase()} module is coming next. We're
                building MailFlow one module at a time.
              </p>

              <Button
                variant="contained"
                onClick={() => setActivePage("Dashboard")}
              >
                Back to Dashboard
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
