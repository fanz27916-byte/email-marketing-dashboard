<template>
  <div class="dashboard-container">
    <!-- Header -->
    <header class="dashboard-header">
      <div class="header-left">
        <h1 class="dashboard-title">Email Analytics</h1>
        <p class="dashboard-subtitle">Monitor your email campaign performance</p>
      </div>
      <div class="header-right">
        <button class="btn btn-primary">
          <span class="btn-icon">📧</span>
          New Campaign
        </button>
        <div class="user-profile">
          <div class="avatar">JD</div>
          <span class="user-name">John Doe</span>
        </div>
      </div>
    </header>

    <!-- Stats Overview -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-header">
          <h3 class="stat-title">Open Rate</h3>
          <span class="stat-trend positive">+12.5%</span>
        </div>
        <div class="stat-value">42.8%</div>
        <div class="stat-subtitle">Above average</div>
        <div class="stat-chart">
          <div class="chart-bar" style="height: 60%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"></div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-header">
          <h3 class="stat-title">Click Rate</h3>
          <span class="stat-trend positive">+8.3%</span>
        </div>
        <div class="stat-value">18.2%</div>
        <div class="stat-subtitle">Industry avg: 15%</div>
        <div class="stat-chart">
          <div class="chart-bar" style="height: 45%; background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);"></div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-header">
          <h3 class="stat-title">Subscribers</h3>
          <span class="stat-trend positive">+5.2%</span>
        </div>
        <div class="stat-value">24,589</div>
        <div class="stat-subtitle">Active this month</div>
        <div class="stat-chart">
          <div class="chart-bar" style="height: 70%; background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);"></div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-header">
          <h3 class="stat-title">Bounce Rate</h3>
          <span class="stat-trend negative">-2.1%</span>
        </div>
        <div class="stat-value">1.4%</div>
        <div class="stat-subtitle">Excellent</div>
        <div class="stat-chart">
          <div class="chart-bar" style="height: 25%; background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);"></div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="content-grid">
      <!-- Chart Section -->
      <div class="chart-section">
        <div class="section-header">
          <h2 class="section-title">Performance Overview</h2>
          <div class="time-filter">
            <button class="time-btn active">7D</button>
            <button class="time-btn">30D</button>
            <button class="time-btn">90D</button>
            <button class="time-btn">1Y</button>
          </div>
        </div>
        <div class="chart-container">
          <!-- Chart would be implemented with a charting library like Chart.js or D3 -->
          <div class="mock-chart">
            <div class="chart-grid">
              <div class="grid-line"></div>
              <div class="grid-line"></div>
              <div class="grid-line"></div>
              <div class="grid-line"></div>
            </div>
            <div class="chart-line open-rate"></div>
            <div class="chart-line click-rate"></div>
            <div class="chart-legend">
              <div class="legend-item">
                <span class="legend-color open"></span>
                <span>Open Rate</span>
              </div>
              <div class="legend-item">
                <span class="legend-color click"></span>
                <span>Click Rate</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Campaign List -->
      <div class="campaign-section">
        <div class="section-header">
          <h2 class="section-title">Recent Campaigns</h2>
          <button class="btn btn-text">View All →</button>
        </div>
        <div class="campaign-list">
          <div class="campaign-item" v-for="campaign in campaigns" :key="campaign.id">
            <div class="campaign-icon" :style="{ backgroundColor: campaign.color }">
              {{ campaign.icon }}
            </div>
            <div class="campaign-details">
              <h4 class="campaign-name">{{ campaign.name }}</h4>
              <div class="campaign-meta">
                <span class="campaign-date">{{ campaign.date }}</span>
                <span class="campaign-status" :class="campaign.status">{{ campaign.status }}</span>
              </div>
            </div>
            <div class="campaign-stats">
              <div class="stat">
                <div class="stat-value">{{ campaign.openRate }}</div>
                <div class="stat-label">Open</div>
              </div>
              <div class="stat">
                <div class="stat-value">{{ campaign.clickRate }}</div>
                <div class="stat-label">Click</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Audience Segmentation -->
      <div class="segmentation-section">
        <div class="section-header">
          <h2 class="section-title">Audience Segmentation</h2>
        </div>
        <div class="segmentation-chart">
          <div class="pie-chart">
            <div class="pie-segment" style="--percentage: 40; --color: #667eea;"></div>
            <div class="pie-segment" style="--percentage: 25; --color: #f093fb;"></div>
            <div class="pie-segment" style="--percentage: 20; --color: #4facfe;"></div>
            <div class="pie-segment" style="--percentage: 15; --color: #43e97b;"></div>
          </div>
          <div class="segmentation-legend">
            <div class="legend-item" v-for="segment in segments" :key="segment.id">
              <span class="legend-dot" :style="{ backgroundColor: segment.color }"></span>
              <span class="legend-label">{{ segment.label }}</span>
              <span class="legend-value">{{ segment.value }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="actions-section">
        <div class="section-header">
          <h2 class="section-title">Quick Actions</h2>
        </div>
        <div class="actions-grid">
          <button class="action-btn">
            <span class="action-icon">📊</span>
            <span class="action-text">Create Report</span>
          </button>
          <button class="action-btn">
            <span class="action-icon">👥</span>
            <span class="action-text">Add Segment</span>
          </button>
          <button class="action-btn">
            <span class="action-icon">📈</span>
            <span class="action-text">View Insights</span>
          </button>
          <button class="action-btn">
            <span class="action-icon">⚙️</span>
            <span class="action-text">Settings</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const campaigns = ref([
  { id: 1, name: 'Welcome Series', date: 'Mar 15, 2024', status: 'active', openRate: '45.2%', clickRate: '18.7%', icon: '👋', color: '#667eea' },
  { id: 2, name: 'Product Launch', date: 'Mar 10, 2024', status: 'completed', openRate: '52.1%', clickRate: '22.3%', icon: '🚀', color: '#f093fb' },
  { id: 3, name: 'Weekly Newsletter', date: 'Mar 8, 2024', status: 'active', openRate: '38.9%', clickRate: '15.8%', icon: '📰', color: '#4facfe' },
  { id: 4, name: 'Promo Campaign', date: 'Mar 5, 2024', status: 'paused', openRate: '41.5%', clickRate: '17.2%', icon: '🎯', color: '#43e97b' },
  { id: 5, name: 'Survey Request', date: 'Mar 1, 2024', status: 'completed', openRate: '48.7%', clickRate: '20.1%', icon: '📝', color: '#f5576c' }
])

const segments = ref([
  { id: 1, label: 'Active Subscribers', value: 40, color: '#667eea' },
  { id: 2, label: 'Engaged Users', value: 25, color: '#f093fb' },
  { id: 3, label: 'New Leads', value: 20, color: '#4facfe' },
  { id: 4, label: 'Inactive', value: 15, color: '#43e97b' }
])
</script>

<style scoped>
.dashboard-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 24px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

/* Header Styles */
.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  padding: 20px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.header-left .dashboard-title {
  font-size: 28px;
  font-weight: 700;
  color: #1a202c;
  margin: 0 0 4px 0;
}

.header-left .dashboard-subtitle {
  font-size: 14px;
  color: #718096;
  margin: 0;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.btn {
  padding: 10px 20px;
  border-radius: 8px;
  border: none;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(102, 126, 234, 0.3);
}

.btn-text {
  background: transparent;
  color: #667eea;
  padding: 8px 16px;
}

.btn-text:hover {
  background: rgba(102, 126, 234, 0.1);
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}

.user-name {
  font-weight: 600;
  color: #1a202c;
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
}

.stat-card {
  background: white;
  padding: 24px;
  border-radius: 16px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 12px rgba(0, 0, 0, 0.1);
}

.stat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.stat-title {
  font-size: 14px;
  color: #718096;
  font-weight: 600;
  margin: 0;
}

.stat-trend {
  font-size: 12px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 12px;
}

.stat-trend.positive {
  background: rgba(72, 187, 120, 0.1);
  color: #48bb78;
}

.stat-trend.negative {
  background: rgba(245, 101, 101, 0.1);
  color: #f56565;
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  color: #1a202c;
  margin-bottom: 4px;
}

.stat-subtitle {
  font-size: 12px;
  color: #a0aec0;
  margin-bottom: 16px;
}

.stat-chart {
  height: 60px;
  background: #f7fafc;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
}

.chart-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  border-radius: 8px 8px 0 0;
}

/* Content Grid */
.content-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
}

.chart-section,
.campaign-section,
.segmentation-section,
.actions-section {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.section-title {
  font-size: 20px;
  font-weight: 700;
  color: #1a202c;
  margin: 0;
}

.time-filter {
  display: flex;
  gap: 8px;
  background: #f7fafc;
  padding: 4px;
  border-radius: 8px;
}

.time-btn {
  padding: 6px 12px;
  border: none;
  background: transparent;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  color: #718096;
  cursor: pointer;
}

.time-btn.active {
  background: white;
  color: #667eea;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* Chart */
.chart-container {
  height: 300px;
  position: relative;
}

.mock-chart {
  height: 100%;
  position: relative;
  background: #f7fafc;
  border-radius: 12px;
  overflow: hidden;
}

.chart-grid {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
}

.grid-line {
  height: 1px;
  background: rgba(0, 0, 0, 0.05);
}

.chart-line {
  position: absolute;
  height: 2px;
  border-radius: 1px;
  animation: drawLine 1.5s ease-out forwards;
}

.chart-line.open-rate {
  background: linear-gradient(90deg, #667eea, #764ba2);
  width: 80%;
  top: 30%;
  left: 10%;
}

.chart-line.click-rate {
  background: linear-gradient(90deg, #f093fb, #f5576c);
  width: 70%;
  top: 60%;
  left: 15%;
}

.chart-legend {
  position: absolute;
  bottom: 20px;
  right: 20px;
  display: flex;
  gap: 16px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #718096;
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.legend-color.open {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.legend-color.click {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

/* Campaign List */
.campaign-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.campaign-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-radius: 12px;
  background: #f7fafc;
  transition: all 0.2s ease;
}

.campaign-item:hover {
  background: #edf2f7;
  transform: translateX(4px);
}

.campaign-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: white;
  flex-shrink: 0;
}

.campaign-details {
  flex: 1;
}

.campaign-name {
  font-size: 16px;
  font-weight: 600;
  color: #1a202c;
  margin: 0 0 4px 0;
}

.campaign-meta {
  display: flex;
  gap: 12px;
  font-size: 12px;
  color: #718096;
}

.campaign-status {
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 11px;
  font-weight: 600;
}

.campaign-status.active {
  background: rgba(72, 187, 120, 0.1);
  color: #48bb78;
}

.campaign-status.completed {
  background: rgba(102, 126, 234, 0.1);
  color: #667eea;
}

.campaign-status.paused {
  background: rgba(237, 137, 54, 0.1);
  color: #ed8936;
}

.campaign-stats {
  display: flex;
  gap: 20px;
}

.campaign-stats .stat {
  text-align: center;
}

.campaign-stats .stat-value {
  font-size: 16px;
  font-weight: 700;
  color: #1a202c;
  margin: 0;
}

.campaign-stats .stat-label {
  font-size: 11px;
  color: #a0aec0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Segmentation */
.segmentation-chart {
  display: flex;
  align-items: center;
  gap: 32px;
}

.pie-chart {
  width: 160px;
  height: 160px;
  border-radius: 50%;
  background: conic-gradient(
    #667eea 0% 40%,
    #f093fb 40% 65%,
    #4facfe 65% 85%,
    #43e97b 85% 100%
  );
  position: relative;
}

.segmentation-legend {
  flex: 1;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.legend-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
}

.legend-label {
  flex: 1;
  font-size: 14px;
  color: #4a5568;
}

.legend-value {
  font-weight: 600;
  color: #1a202c;
}

/* Actions */
.actions-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 24px 16px;
  background: #f7fafc;
  border: 2px solid transparent;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-btn:hover {
  background: white;
  border-color: #667eea;
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(102, 126, 234, 0.15);
}

.action-icon {
  font-size: 32px;
}

.action-text {
  font-size: 14px;
  font-weight: 600;
  color: #4a5568;
}

/* Responsive */
@media (max-width: 1200px) {
  .content-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .dashboard-header {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
  
  .header-right {
    flex-direction: column;
    gap: 12px;
  }
  
  .segmentation-chart {
    flex-direction: column;
    text-align: center;
  }
}

@media (max-width: 480px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .actions-grid {
    grid-template-columns: 1fr;
  }
}

@keyframes drawLine {
  from {
    width: 0;
  }
  to {
    width: 80%;
  }
}
</style>