/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import dns from 'dns';
import { Project, Skill, ContactMessage, UserProfile } from '../src/types';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

// Mongoose Schemas (used if MongoDB URI is available)
const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ['Languages', 'Frontend', 'Backend', 'Database', 'Tools', 'Operating Systems'], required: true },
  level: { type: Number, required: true, min: 0, max: 100 },
  iconName: { type: String, required: true }
});

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  technologies: [{ type: String }],
  imageUrl: { type: String, required: true },
  githubUrl: { type: String, required: true },
  demoUrl: { type: String, required: true },
  featured: { type: Boolean, default: false }
});

const ContactMessageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

export let MongooseSkill: mongoose.Model<any> | null = null;
export let MongooseProject: mongoose.Model<any> | null = null;
export let MongooseContact: mongoose.Model<any> | null = null;

let isConnectedToMongo = false;

// Sample Seed Data
const initialSkills: Skill[] = [
  // Languages
  { id: 's_lang_c', name: 'C', category: 'Languages', level: 85, iconName: 'Code2' },
  { id: 's_lang_cpp', name: 'C++', category: 'Languages', level: 80, iconName: 'Code2' },
  { id: 's_lang_java', name: 'Java', category: 'Languages', level: 85, iconName: 'Code2' },
  { id: 's_lang_js', name: 'JavaScript', category: 'Languages', level: 90, iconName: 'FileCode2' },
  { id: 's_lang_py', name: 'Python', category: 'Languages', level: 85, iconName: 'FileCode2' },
  // Frontend
  { id: 's1', name: 'React.js', category: 'Frontend', level: 95, iconName: 'Atom' },
  { id: 's_fe_bs', name: 'Bootstrap', category: 'Frontend', level: 85, iconName: 'Palette' },
  { id: 's3', name: 'Tailwind CSS', category: 'Frontend', level: 95, iconName: 'Palette' },
  { id: 's2', name: 'TypeScript', category: 'Frontend', level: 90, iconName: 'FileCode2' },
  // Backend
  { id: 's5', name: 'Node.js / Express', category: 'Backend', level: 90, iconName: 'Cpu' },
  { id: 's_be_flask', name: 'Flask', category: 'Backend', level: 80, iconName: 'Wind' },
  { id: 's6', name: 'GraphQL / REST APIs', category: 'Backend', level: 88, iconName: 'Network' },
  // Database
  { id: 's_db_sql', name: 'SQL Database', category: 'Database', level: 85, iconName: 'Database' },
  { id: 's8', name: 'MongoDB / Mongoose', category: 'Database', level: 85, iconName: 'Database' },
  // Tools
  { id: 's11', name: 'Git & GitHub', category: 'Tools', level: 90, iconName: 'GitBranch' },
  { id: 's12', name: 'Docker / Containers', category: 'Tools', level: 80, iconName: 'Container' },
  { id: 's13', name: 'AWS / Cloud Services', category: 'Tools', level: 78, iconName: 'Cloud' },
  // Operating Systems
  { id: 's_os_win', name: 'Windows', category: 'Operating Systems', level: 90, iconName: 'Monitor' },
  { id: 's_os_lin', name: 'Linux', category: 'Operating Systems', level: 85, iconName: 'Terminal' }
];

const initialProjects: Project[] = [
  {
    id: 'p1',
    title: 'Recipe Book',
    description: 'A beautifully crafted digital recipe book application with real-time ingredients scale converter, interactive dietary filters, and custom preparation guides.',
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express'],
    imageUrl: '/images/project_recipe_book.jpg',
    githubUrl: 'https://github.com/karunadeshmukh/recipe-book',
    demoUrl: '#',
    featured: true
  },
  {
    id: 'p2',
    title: 'Fake News Analyzer',
    description: 'An intelligent AI-powered news curation and verification platform. Leverages machine learning models to detect misinformation, analyze semantic intent, and summarize articles.',
    technologies: ['React.js', 'Flask', 'Python', 'Tailwind CSS', 'MongoDB'],
    imageUrl: '/images/project_news_analyzer.jpg',
    githubUrl: 'https://github.com/karunadeshmukh/fake-news-analyzer',
    demoUrl: '#',
    featured: true
  },
  {
    id: 'p3',
    title: 'E-commerce shopping app',
    description: 'A high-performance online storefront featuring animated cart transitions, biometric security simulations, clean category filters, and checkout integration pathways.',
    technologies: ['React.js', 'Tailwind CSS', 'Lucide React', 'Node.js', 'Express', 'MongoDB'],
    imageUrl: '/images/project_ecommerce_app.jpg',
    githubUrl: 'https://github.com/karunadeshmukh/ecommerce-shopping-app',
    demoUrl: '#',
    featured: true
  }
];

export const userProfile: UserProfile = {
  name: 'Karuna Deshmukh',
  title: 'Full Stack Engineer & UI/UX Designer',
  subtitle: 'Crafting beautiful, performant, and reliable web applications from server to pixel.',
  aboutText: 'I am a highly driven Full Stack Developer and UI/UX Designer with a B.Tech in Computer Science and Engineering from Nagpur. I specialize in building responsive web applications using React, Node.js, Express, and MongoDB. I have hands-on experience in building scalable architectures and am deeply passionate about writing clean, maintainable, and elegant code.',
  profileImageUrl: '/images/portfolio_profile_photo.jpg',
  heroImageUrl: '/images/portfolio_hero_illustration.jpg',
  resumeUrl: '#',
  socialLinks: {
    github: 'https://github.com/karunadeshmukh',
    linkedin: 'https://linkedin.com/in/karunadeshmukh',
    twitter: 'https://twitter.com/karunadeshmukh',
    email: 'karunadeshmukh515@gmail.com'
  },
  education: [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'Yashwantrao Chavan College of Engineering, Nagpur',
      period: '2021 - 2025',
      description: 'Focusing on Core Computer Science principles, Software Engineering, Database Systems, and Web Technologies.'
    }
  ],
  experience: [
    {
      role: 'Web Developer Intern',
      company: 'Unified Mentor Pvt Ltd',
      period: '2024',
      description: 'Worked on designing and developing responsive front-end components and integrating backend API routes. Collaborated on code optimization and improved user experience flows across multiple web application projects.'
    }
  ]
};

// Local JSON DB State
interface LocalDB {
  skills: Skill[];
  projects: Project[];
  messages: ContactMessage[];
}

function ensureLocalDBExists() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    const initialDb: LocalDB = {
      skills: initialSkills,
      projects: initialProjects,
      messages: []
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialDb, null, 2), 'utf-8');
  }
}

function readLocalDB(): LocalDB {
  ensureLocalDBExists();
  try {
    const content = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(content);
  } catch (err) {
    console.error('Error reading local JSON database, resetting. Error:', err);
    const initialDb: LocalDB = {
      skills: initialSkills,
      projects: initialProjects,
      messages: []
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialDb, null, 2), 'utf-8');
    return initialDb;
  }
}

function writeLocalDB(data: LocalDB) {
  ensureLocalDBExists();
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

async function resolveMongoSrvUri(originalUri: string) {
  if (!originalUri.startsWith('mongodb+srv://')) {
    return originalUri;
  }

  const normalized = originalUri.substring('mongodb+srv://'.length);
  const [authHostPart, queryString] = normalized.split('?');
  const authSplitParts = authHostPart.split('@');
  const authPart = authSplitParts.length > 1 ? authSplitParts.slice(0, -1).join('@') : null;
  const hostAndPath = authSplitParts.slice(-1)[0];
  const [host, ...dbPathParts] = hostAndPath.split('/');
  const dbName = dbPathParts.join('/') || '';
  const srvHost = host;

  console.log(`Resolving MongoDB Atlas SRV records for ${srvHost}...`);

  const resolver = dns.promises;
  const srvRecords = await resolver.resolveSrv(`_mongodb._tcp.${srvHost}`);
  if (!srvRecords.length) {
    throw new Error(`No SRV records found for ${srvHost}`);
  }

  const explicitHosts: string[] = [];
  for (const record of srvRecords) {
    // Preserve hostnames for Atlas TLS validation and SNI compatibility.
    explicitHosts.push(`${record.name}:${record.port}`);
  }

  const authPrefix = authPart ? `${authPart}@` : '';
  const params = new URLSearchParams(queryString || '');
  if (!params.has('tls') && !params.has('ssl')) {
    params.set('tls', 'true');
  }
  if (!params.has('retryWrites')) {
    params.set('retryWrites', 'true');
  }
  if (!params.has('w')) {
    params.set('w', 'majority');
  }

  const explicitUri = `mongodb://${authPrefix}${explicitHosts.join(',')}/${dbName}${params.toString() ? `?${params.toString()}` : ''}`;
  console.log('Converted MongoDB+SRV URI to explicit host list for direct connection.');
  return explicitUri;
}

// Database Connection & Interface Methods
export async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

  if (mongoUri) {
    try {
      console.log('Attempting to connect to MongoDB...');

      // Use public DNS servers for Atlas SRV resolution when local DNS is blocked.
      dns.setServers(['8.8.8.8', '1.1.1.1']);
      console.log('Using public DNS resolvers for MongoDB Atlas SRV lookup.');

      const connectionUri = await (async () => {
        if (!mongoUri.startsWith('mongodb+srv://')) {
          return mongoUri;
        }

        try {
          return await resolveMongoSrvUri(mongoUri);
        } catch (resolveError) {
          console.warn('SRV resolution fallback failed, retrying with original MongoDB URI.', resolveError);
          return mongoUri;
        }
      })();

      // Register event listeners on connection
      mongoose.connection.on('error', (err) => {
        console.error('Mongoose connection error:', err);
      });
      mongoose.connection.on('disconnected', () => {
        console.warn('Mongoose connection lost.');
      });

      await mongoose.connect(connectionUri, { serverSelectionTimeoutMS: 5000 });
      console.log('Successfully connected to MongoDB.');

      // Initialize Mongoose Models safely avoiding OverwriteModelError
      MongooseSkill = mongoose.models.Skill || mongoose.model('Skill', SkillSchema);
      MongooseProject = mongoose.models.Project || mongoose.model('Project', ProjectSchema);
      MongooseContact = mongoose.models.ContactMessage || mongoose.model('ContactMessage', ContactMessageSchema);
      isConnectedToMongo = true;

      // Seed initial data to MongoDB if empty
      const skillCount = await MongooseSkill.countDocuments();
      if (skillCount === 0) {
        console.log('Seeding initial skills into MongoDB...');
        await MongooseSkill.insertMany(initialSkills.map(({ id, ...rest }) => rest));
      }

      const projectCount = await MongooseProject.countDocuments();
      if (projectCount === 0) {
        console.log('Seeding initial projects into MongoDB...');
        await MongooseProject.insertMany(initialProjects.map(({ id, ...rest }) => rest));
      }
    } catch (err) {
      console.error('Failed to connect to MongoDB, falling back to JSON storage. Error:', err);
      console.log('Using local JSON database fallback. The app will still run with local data storage.');
      isConnectedToMongo = false;
      ensureLocalDBExists();
    }
  } else {
    console.log('No MONGODB_URI found. Initializing lightweight local JSON file database...');
    isConnectedToMongo = false;
    ensureLocalDBExists();
  }
}

// Universal Repository Methods (works seamlessly on Mongoose or JSON storage)
export const db = {
  isUsingMongo: () => isConnectedToMongo,
  getMongoUri: () => {
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;
    if (!mongoUri) return 'None';
    return mongoUri.replace(/:([^:@]+)@/, ':******@');
  },

  async getSkills(): Promise<Skill[]> {
    if (isConnectedToMongo && MongooseSkill) {
      const skills = await MongooseSkill.find();
      return skills.map(s => ({
        id: s._id.toString(),
        name: s.name,
        category: s.category,
        level: s.level,
        iconName: s.iconName
      }));
    } else {
      return readLocalDB().skills;
    }
  },

  async getProjects(): Promise<Project[]> {
    if (isConnectedToMongo && MongooseProject) {
      const projects = await MongooseProject.find();
      return projects.map(p => ({
        id: p._id.toString(),
        title: p.title,
        description: p.description,
        technologies: p.technologies,
        imageUrl: p.imageUrl,
        githubUrl: p.githubUrl,
        demoUrl: p.demoUrl,
        featured: p.featured
      }));
    } else {
      return readLocalDB().projects;
    }
  },

  async addContactMessage(message: Omit<ContactMessage, 'id' | 'createdAt'>): Promise<ContactMessage> {
    if (isConnectedToMongo && MongooseContact) {
      const dbMsg = new MongooseContact({
        name: message.name,
        email: message.email,
        subject: message.subject,
        message: message.message,
        createdAt: new Date()
      });
      const saved = await dbMsg.save();
      return {
        id: saved._id.toString(),
        name: saved.name,
        email: saved.email,
        subject: saved.subject,
        message: saved.message,
        createdAt: saved.createdAt.toISOString()
      };
    } else {
      const localData = readLocalDB();
      const newMessage: ContactMessage = {
        id: `m_${Date.now()}`,
        name: message.name,
        email: message.email,
        subject: message.subject,
        message: message.message,
        createdAt: new Date().toISOString()
      };
      localData.messages.push(newMessage);
      writeLocalDB(localData);
      return newMessage;
    }
  }
};
