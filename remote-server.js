// remote-server.js - Pure JavaScript Remote MCP Server for Vibe Coders
import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Core MCP Logic (converted to JavaScript)
class VibeCodersCore {
  constructor() {
    this.posts = new Map();
    this.vibeProfile = null;
  }

  async setupBrandVibe(args) {
    this.vibeProfile = {
      brand: args.brand,
      tone: args.tone,
      targetAudience: args.targetAudience,
      keyTopics: args.keyTopics,
      brandColors: args.brandColors || [],
      contentPillars: args.contentPillars || []
    };

    return {
      success: true,
      data: {
        message: `✨ Brand Vibe Profile Created Successfully! ✨

🏢 Brand: ${this.vibeProfile.brand}
🎭 Tone: ${this.vibeProfile.tone}
👥 Target Audience: ${this.vibeProfile.targetAudience}
📝 Key Topics: ${this.vibeProfile.keyTopics.join(', ')}

Your brand personality is now locked and loaded! Ready to create some viral content! 🚀`,
        profile: this.vibeProfile
      }
    };
  }

  async createSocialPost(args) {
    if (!this.vibeProfile) {
      throw new Error("Please set up your brand vibe profile first using setup_brand_vibe");
    }

    const platform = args.platform;
    const topic = args.topic;
    const contentType = args.contentType || 'educational';
    const includeHashtags = args.includeHashtags !== false;

    const content = this.generatePlatformContent(platform, topic, contentType);
    const hashtags = includeHashtags ? this.generateHashtags(topic, platform) : [];
    
    const postId = `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const post = {
      id: postId,
      platform,
      content,
      hashtags,
      status: 'draft',
      createdAt: new Date().toISOString(),
      topic,
      contentType
    };

    this.posts.set(postId, post);

    return {
      success: true,
      data: {
        postId,
        platform: platform.toUpperCase(),
        topic,
        content,
        hashtags,
        characterCount: content.length + hashtags.join(' ').length,
        optimizedFor: `${this.vibeProfile?.tone} tone, targeting ${this.vibeProfile?.targetAudience}`,
        status: 'draft'
      }
    };
  }

  async generateContentIdeas(args) {
    if (!this.vibeProfile) {
      throw new Error("Please set up your brand vibe profile first using setup_brand_vibe");
    }

    const platform = args.platform;
    const numberOfIdeas = args.numberOfIdeas || 5;
    const trending = args.trending || false;

    const ideas = [];
    
    for (let i = 0; i < numberOfIdeas; i++) {
      const topic = this.vibeProfile.keyTopics[i % this.vibeProfile.keyTopics.length];
      const idea = {
        id: i + 1,
        topic,
        platform,
        contentType: 'post',
        hook: this.generateHook(topic, platform),
        keyPoints: this.generateKeyPoints(topic),
        callToAction: this.generateCTA(platform),
        hashtags: this.generateHashtags(topic, platform),
        estimatedEngagement: Math.floor(Math.random() * 50) + 10 + '%'
      };
      ideas.push(idea);
    }

    return {
      success: true,
      data: {
        platform: platform.toUpperCase(),
        totalIdeas: numberOfIdeas,
        trending,
        ideas,
        brandAlignment: `Optimized for ${this.vibeProfile.tone} tone`
      }
    };
  }

  async getAllPosts() {
    return {
      success: true,
      data: {
        totalPosts: this.posts.size,
        posts: Array.from(this.posts.values())
      }
    };
  }

  async getBrandProfile() {
    return {
      success: true,
      data: this.vibeProfile
    };
  }

  // Helper methods
  generateHook(topic, platform) {
    const hooks = [
      `🤔 Ever wondered how to master ${topic}?`,
      `🚀 Here's the ${topic} secret nobody talks about...`,
      `💡 3 ${topic} hacks that changed everything`,
      `🔥 Why ${topic} is the game-changer you need`
    ];
    return hooks[Math.floor(Math.random() * hooks.length)];
  }

  generateKeyPoints(topic) {
    return [
      `Start with ${topic} fundamentals`,
      `Avoid common ${topic} mistakes`,
      `Advanced ${topic} techniques`
    ];
  }

  generateCTA(platform) {
    const ctas = {
      instagram: "Double tap if you agree! 💖",
      twitter: "Retweet if this helped! 🔄",
      linkedin: "What's your experience? Share below 👇",
      tiktok: "Follow for more tips! ✨",
      facebook: "Share with your network! 🌐"
    };
    return ctas[platform] || "Let me know your thoughts!";
  }

  generateHashtags(topic, platform) {
    const topicTag = `#${topic.replace(/\s+/g, '').toLowerCase()}`;
    const platformTags = {
      instagram: ['#instagood', '#motivation'],
      twitter: ['#TwitterTips', '#productivity'],
      linkedin: ['#LinkedIn', '#professional'],
      tiktok: ['#fyp', '#viral'],
      facebook: ['#socialMedia', '#tips']
    };
    
    return [topicTag, ...(platformTags[platform] || ['#content'])];
  }

  generatePlatformContent(platform, topic, contentType) {
    const templates = {
      instagram: `✨ Ready to level up your ${topic}? 

Here's what I learned after years in the game:

🎯 Focus on fundamentals first
💪 Consistency beats perfection  
🚀 Learn from failures, not just wins

What's been your biggest ${topic} breakthrough?`,

      twitter: `🔥 Hot take on ${topic}:

Most people overcomplicate it. Here's what actually works:

→ Start small
→ Be consistent  
→ Track progress

The secret isn't knowing more—it's doing more with what you know.`,

      linkedin: `The ${topic} conversation everyone needs to have 💭

After working with hundreds of professionals, I've noticed a pattern: those who succeed with ${topic} share these 3 traits:

▸ They focus on systems, not goals
▸ They measure what matters
▸ They adapt quickly to feedback

The landscape of ${topic} is changing rapidly.`,

      tiktok: `POV: You finally understand ${topic} ✨

Before: Confused, overwhelmed, making no progress
After: Clear strategy, consistent results, unstoppable growth

The difference? I stopped trying to do everything and started focusing on what moves the needle.`,

      facebook: `Let's talk about ${topic} 💬

I see so many people struggling with this, and honestly? It doesn't have to be that hard.

The breakthrough moment for me was realizing that ${topic} success comes from clarity, simple systems, and patient execution.

Stop overcomplicating it. Start with the basics.`
    };

    return templates[platform] || templates.instagram;
  }
}

class RemoteVibeCodersServer {
  constructor(port = 3000) {
    this.port = port;
    this.app = express();
    this.core = new VibeCodersCore();
    this.setupMiddleware();
    this.setupRoutes();
    this.setupServer();
  }

  setupMiddleware() {
    this.app.use(cors());
    this.app.use(express.json());
    this.app.use(express.static('public'));
    
    // Request logging
    this.app.use((req, res, next) => {
      console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
      next();
    });
  }

  setupRoutes() {
    // Health check
    this.app.get('/health', (req, res) => {
      res.json({ 
        status: 'healthy', 
        timestamp: new Date().toISOString(),
        service: 'Vibe Coders MCP Server',
        version: '1.0.0'
      });
    });

    // API Info
    this.app.get('/api', (req, res) => {
      res.json({
        service: 'Vibe Coders Remote MCP Server',
        version: '1.0.0',
        endpoints: {
          'POST /api/setup-brand': 'Setup brand vibe profile',
          'POST /api/create-post': 'Create social media post',
          'POST /api/generate-ideas': 'Generate content ideas',
          'GET /api/posts': 'Get all posts',
          'GET /api/brand': 'Get brand profile',
          'GET /health': 'Health check',
          'WebSocket /ws': 'Real-time updates'
        },
        documentation: '/docs'
      });
    });

    // MCP Tool Endpoints
    this.app.post('/api/setup-brand', async (req, res) => {
      try {
        const result = await this.core.setupBrandVibe(req.body);
        res.json(result);
        this.broadcastUpdate('brand_setup', result.data);
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
    });

    this.app.post('/api/create-post', async (req, res) => {
      try {
        const result = await this.core.createSocialPost(req.body);
        res.json(result);
        this.broadcastUpdate('post_created', result.data);
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
    });

    this.app.post('/api/generate-ideas', async (req, res) => {
      try {
        const result = await this.core.generateContentIdeas(req.body);
        res.json(result);
        this.broadcastUpdate('ideas_generated', result.data);
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
    });

    this.app.get('/api/posts', async (req, res) => {
      try {
        const result = await this.core.getAllPosts();
        res.json(result);
      } catch (error) {
        res.status(500).json({ success: false, error: error.message });
      }
    });

    this.app.get('/api/brand', async (req, res) => {
      try {
        const result = await this.core.getBrandProfile();
        res.json(result);
      } catch (error) {
        res.status(500).json({ success: false, error: error.message });
      }
    });

    // Serve documentation
    this.app.get('/docs', (req, res) => {
      res.send(this.generateDocumentation());
    });
  }

  setupServer() {
    this.server = createServer(this.app);
    this.wss = new WebSocketServer({ server: this.server });

    this.wss.on('connection', (ws) => {
      console.log('🔌 New WebSocket connection established');
      
      ws.send(JSON.stringify({
        type: 'connection',
        message: 'Connected to Vibe Coders MCP Server',
        timestamp: new Date().toISOString()
      }));

      ws.on('message', (message) => {
        try {
          const data = JSON.parse(message.toString());
          console.log('📨 WebSocket message received:', data);
          
          // Echo back for now
          ws.send(JSON.stringify({
            type: 'echo',
            data,
            timestamp: new Date().toISOString()
          }));
        } catch (error) {
          ws.send(JSON.stringify({
            type: 'error',
            message: 'Invalid JSON message',
            timestamp: new Date().toISOString()
          }));
        }
      });

      ws.on('close', () => {
        console.log('🔌 WebSocket connection closed');
      });
    });
  }

  broadcastUpdate(type, data) {
    const message = JSON.stringify({
      type,
      data,
      timestamp: new Date().toISOString()
    });

    this.wss.clients.forEach(client => {
      if (client.readyState === 1) { // WebSocket.OPEN
        client.send(message);
      }
    });
  }

  generateDocumentation() {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <title>Vibe Coders MCP API Documentation</title>
        <style>
            body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
            .endpoint { background: #f5f5f5; padding: 15px; margin: 10px 0; border-radius: 5px; }
            .method { background: #007acc; color: white; padding: 5px 10px; border-radius: 3px; display: inline-block; }
            .example { background: #333; color: #fff; padding: 10px; margin: 10px 0; border-radius: 3px; overflow-x: auto; }
            pre { margin: 0; }
            h1 { color: #007acc; }
            .success { background: #d4edda; color: #155724; padding: 10px; border-radius: 3px; margin: 10px 0; }
        </style>
    </head>
    <body>
        <h1>🎨 Vibe Coders MCP API Documentation</h1>
        
        <div class="success">
            <strong>🚀 Server Status:</strong> Running on port ${this.port}<br>
            <strong>⏰ Started:</strong> ${new Date().toISOString()}
        </div>
        
        <h2>Base URL</h2>
        <p><code>http://localhost:${this.port}</code></p>
        
        <h2>Quick Test</h2>
        <div class="example">
<pre>curl http://localhost:${this.port}/health</pre>
        </div>
        
        <h2>Endpoints</h2>
        
        <div class="endpoint">
            <h3><span class="method">POST</span> /api/setup-brand</h3>
            <p>Setup your brand vibe profile</p>
            <div class="example">
<pre>curl -X POST http://localhost:${this.port}/api/setup-brand \\
  -H "Content-Type: application/json" \\
  -d '{
    "brand": "Vibe Coders",
    "tone": "professional and inspiring",
    "targetAudience": "developers and entrepreneurs",
    "keyTopics": ["coding", "AI", "productivity"]
  }'</pre>
            </div>
        </div>

        <div class="endpoint">
            <h3><span class="method">POST</span> /api/create-post</h3>
            <p>Create optimized social media posts</p>
            <div class="example">
<pre>curl -X POST http://localhost:${this.port}/api/create-post \\
  -H "Content-Type: application/json" \\
  -d '{
    "platform": "linkedin",
    "topic": "AI productivity tools",
    "contentType": "educational",
    "includeHashtags": true
  }'</pre>
            </div>
        </div>

        <div class="endpoint">
            <h3><span class="method">POST</span> /api/generate-ideas</h3>
            <p>Generate content ideas for social media</p>
            <div class="example">
<pre>curl -X POST http://localhost:${this.port}/api/generate-ideas \\
  -H "Content-Type: application/json" \\
  -d '{
    "platform": "instagram",
    "numberOfIdeas": 5,
    "trending": true
  }'</pre>
            </div>
        </div>

        <div class="endpoint">
            <h3><span class="method">GET</span> /api/posts</h3>
            <p>Get all created posts</p>
            <div class="example">
<pre>curl http://localhost:${this.port}/api/posts</pre>
            </div>
        </div>

        <div class="endpoint">
            <h3><span class="method">GET</span> /api/brand</h3>
            <p>Get current brand profile</p>
            <div class="example">
<pre>curl http://localhost:${this.port}/api/brand</pre>
            </div>
        </div>

        <h2>WebSocket Connection</h2>
        <p>Connect to <code>ws://localhost:${this.port}/ws</code> for real-time updates</p>

        <h2>Testing in Browser</h2>
        <div class="example">
<pre>// JavaScript example
fetch('http://localhost:${this.port}/api/create-post', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    platform: 'twitter',
    topic: 'productivity hacks',
    contentType: 'inspirational'
  })
})
.then(res => res.json())
.then(data => console.log(data));</pre>
        </div>

        <footer style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #ccc; text-align: center;">
            <p>🎨 <strong>Vibe Coders MCP Server</strong> - AI-Powered Social Media Content Generation</p>
        </footer>
    </body>
    </html>
    `;
  }

  start() {
    this.server.listen(this.port, () => {
      console.log(`
🚀 Vibe Coders Remote MCP Server Started!

📍 Server: http://localhost:${this.port}
📚 API Docs: http://localhost:${this.port}/docs
📡 WebSocket: ws://localhost:${this.port}/ws
💡 API Info: http://localhost:${this.port}/api

🎯 Ready to accept remote requests!
      `);
    });
  }
}

// Start the server
const server = new RemoteVibeCodersServer(3000);
server.start();