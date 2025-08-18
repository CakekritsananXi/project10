const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data
const mockData = {
  dashboardMetrics: {
    followers: 124500,
    engagement: 4.8,
    reach: 89200,
    posts: 42,
    timeRange: '30d'
  },

  recentActivity: [
    {
      id: '1',
      type: 'post',
      title: 'New blog post published',
      description: '"5 AI Tools Every Content Creator Should Know" went live on LinkedIn',
      timestamp: '2 hours ago',
      platform: 'LinkedIn',
      metrics: { likes: 42, comments: 8, shares: 12 }
    },
    {
      id: '2',
      type: 'engagement',
      title: 'High engagement detected',
      description: 'Your Instagram story about remote work tips is performing 300% above average',
      timestamp: '4 hours ago',
      platform: 'Instagram'
    },
    {
      id: '3',
      type: 'follower',
      title: 'Follower milestone reached',
      description: 'Congratulations! You\'ve reached 10K followers on Twitter',
      timestamp: '6 hours ago',
      platform: 'Twitter'
    }
  ],

  analytics: {
    metrics: [
      {
        title: 'Total Followers',
        value: '124.5K',
        change: 12.5,
        icon: 'Users',
        color: 'text-blue-600'
      },
      {
        title: 'Engagement Rate',
        value: '4.8%',
        change: 8.2,
        icon: 'Heart',
        color: 'text-red-500'
      },
      {
        title: 'Total Reach',
        value: '89.2K',
        change: 15.3,
        icon: 'Eye',
        color: 'text-green-600'
      },
      {
        title: 'Comments',
        value: '2.3K',
        change: -5.1,
        icon: 'MessageCircle',
        color: 'text-purple-600'
      }
    ],
    chartData: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [
        {
          label: 'Followers',
          data: [65000, 78000, 89000, 95000, 110000, 124500],
          borderColor: 'rgb(75, 192, 192)',
          tension: 0.1
        }
      ]
    }
  },

  posts: [
    {
      id: '1',
      content: 'Excited to share our latest insights on AI in content creation! 🚀',
      platforms: ['LinkedIn', 'Twitter'],
      scheduledAt: '2024-01-15T14:00:00Z',
      status: 'scheduled',
      metrics: { likes: 0, shares: 0, comments: 0, reach: 0 }
    },
    {
      id: '2',
      content: 'Behind the scenes of our content creation process 📹',
      platforms: ['Instagram', 'TikTok'],
      publishedAt: '2024-01-14T10:30:00Z',
      status: 'published',
      metrics: { likes: 256, shares: 45, comments: 23, reach: 12500 }
    }
  ],

  trendingTopics: [
    {
      topic: 'AI Content Creation',
      volume: 45200,
      change: 127.5,
      platforms: ['LinkedIn', 'Twitter', 'Reddit']
    },
    {
      topic: 'Remote Work Tips',
      volume: 38900,
      change: 23.1,
      platforms: ['LinkedIn', 'Instagram', 'TikTok']
    }
  ],

  teamMembers: [
    {
      id: '1',
      name: 'John Doe',
      role: 'Content Manager',
      avatar: 'JD',
      status: 'online'
    },
    {
      id: '2',
      name: 'Jane Smith',
      role: 'Designer',
      avatar: 'JS',
      status: 'away'
    }
  ]
};

// Utility function to simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// API Routes

// Dashboard endpoints
app.get('/api/dashboard/metrics', async (req, res) => {
  await delay(500); // Simulate network delay
  res.json(mockData.dashboardMetrics);
});

app.get('/api/dashboard/activity', async (req, res) => {
  await delay(300);
  res.json(mockData.recentActivity);
});

// Analytics endpoints
app.get('/api/analytics', async (req, res) => {
  await delay(800);
  const { timeRange = '30d' } = req.query;
  res.json({ ...mockData.analytics, timeRange });
});

app.get('/api/analytics/content-performance', async (req, res) => {
  await delay(600);
  res.json([
    {
      id: '1',
      title: 'AI Tools Guide',
      platform: 'LinkedIn',
      engagement: 94,
      reach: 12500,
      clicks: 450
    },
    {
      id: '2',
      title: 'Remote Work Tips',
      platform: 'Instagram',
      engagement: 87,
      reach: 8900,
      clicks: 320
    }
  ]);
});

app.get('/api/analytics/competitors', async (req, res) => {
  await delay(700);
  res.json([
    {
      name: 'TechFlow Solutions',
      followers: 45200,
      engagement: 4.2,
      growth: 12.5
    },
    {
      name: 'Innovation Labs',
      followers: 38900,
      engagement: 5.7,
      growth: 8.3
    }
  ]);
});

// Content endpoints
app.get('/api/posts', async (req, res) => {
  await delay(400);
  res.json(mockData.posts);
});

app.post('/api/posts', async (req, res) => {
  await delay(600);
  const newPost = {
    id: Date.now().toString(),
    ...req.body,
    status: 'draft'
  };
  mockData.posts.push(newPost);
  res.status(201).json(newPost);
});

app.patch('/api/posts/:id', async (req, res) => {
  await delay(400);
  const { id } = req.params;
  const postIndex = mockData.posts.findIndex(post => post.id === id);

  if (postIndex === -1) {
    return res.status(404).json({ error: 'Post not found' });
  }

  mockData.posts[postIndex] = { ...mockData.posts[postIndex], ...req.body };
  res.json(mockData.posts[postIndex]);
});

app.delete('/api/posts/:id', async (req, res) => {
  await delay(300);
  const { id } = req.params;
  const postIndex = mockData.posts.findIndex(post => post.id === id);

  if (postIndex === -1) {
    return res.status(404).json({ error: 'Post not found' });
  }

  mockData.posts.splice(postIndex, 1);
  res.status(204).send();
});

// Calendar endpoints
app.get('/api/calendar/posts', async (req, res) => {
  await delay(500);
  const { month } = req.query;
  const scheduledPosts = mockData.posts.filter(post => post.status === 'scheduled');
  res.json(scheduledPosts);
});

app.post('/api/calendar/schedule', async (req, res) => {
  await delay(600);
  const scheduledPost = {
    id: Date.now().toString(),
    ...req.body,
    status: 'scheduled'
  };
  mockData.posts.push(scheduledPost);
  res.status(201).json(scheduledPost);
});

// AI/Content Generation endpoints
app.post('/api/ai/generate-content', async (req, res) => {
  await delay(2000); // Simulate AI processing time
  const { prompt, type } = req.body;

  const mockResponses = {
    caption: `Exciting news! 🎉 ${prompt} - Here's what you need to know about this game-changing development. #AI #Innovation #TechTrends`,
    blog: `# ${prompt}\n\nThis is a comprehensive guide about ${prompt}. Here's what you need to know...\n\n## Key Points\n- Important insight 1\n- Important insight 2\n- Important insight 3`,
    tweet: `🚀 ${prompt} is transforming the way we work! Here are 3 key takeaways: 1) Efficiency boost 2) Better insights 3) Enhanced creativity #AI #ProductivityTips`
  };

  res.json(mockResponses[type] || mockResponses.caption);
});

app.post('/api/ai/analyze-content', async (req, res) => {
  await delay(1500);
  const { content } = req.body;

  res.json({
    score: Math.floor(Math.random() * 30) + 70, // 70-100
    suggestions: [
      'Add more engaging emojis',
      'Include a call-to-action',
      'Consider adding hashtags',
      'Optimize posting time for better reach'
    ],
    sentiment: 'positive',
    readability: 'good',
    engagement_prediction: Math.floor(Math.random() * 50) + 50
  });
});

app.get('/api/ai/trending-topics', async (req, res) => {
  await delay(800);
  res.json(mockData.trendingTopics);
});

// Team/Collaboration endpoints
app.get('/api/team/members', async (req, res) => {
  await delay(400);
  res.json(mockData.teamMembers);
});

app.get('/api/collaboration/approvals', async (req, res) => {
  await delay(500);
  res.json([
    {
      id: '1',
      postId: '1',
      requester: 'John Doe',
      status: 'pending',
      submittedAt: '2024-01-15T09:00:00Z'
    }
  ]);
});

app.post('/api/collaboration/submit-approval', async (req, res) => {
  await delay(600);
  const { postId, approvers } = req.body;

  res.json({
    id: Date.now().toString(),
    postId,
    approvers,
    status: 'pending',
    submittedAt: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`Mock backend server running on port ${PORT}`);
  console.log(`API available at http://0.0.0.0:${PORT}/api`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`Port ${PORT} is busy, trying ${PORT + 1}...`);
    server.listen(PORT + 1, '0.0.0.0');
  } else {
    console.error('Server error:', err);
  }
});

module.exports = app;