// T5: Implement offline-first storage, notifications and background data synchronization
// Exact lines extracted from App_3.js (120 lines)

/* L0040 */ 
/* L0041 */ import { auth, db } from './firebaseConfig';
/* L0042 */ import AsyncStorage from '@react-native-async-storage/async-storage';
/* L0043 */ import NetInfo from '@react-native-community/netinfo';
/* L0044 */ import * as Notifications from 'expo-notifications';
/* L0045 */ 
/* L0046 */ // Configure how notifications display while the app is open
/* L0047 */ Notifications.setNotificationHandler({
/* L0232 */   const [assignmentMode, setAssignmentMode] = useState('single');
/* L0233 */   const [selectedInternId, setSelectedInternId] = useState('');
/* L0234 */ 
/* L0235 */   // LEARNING
/* L0236 */ 
/* L0237 */   const [completedLessons, setCompletedLessons] = useState({});
/* L0238 */   const [selectedCourse, setSelectedCourse] = useState(null);
/* L0239 */   const [savingLesson, setSavingLesson] = useState(false);
/* L0240 */ 
/* L0241 */   // ATTENDANCE
/* L0242 */ 
/* L0243 */   const [attendance, setAttendance] = useState([]);
/* L0244 */ 
/* L0245 */   // ADMIN DATA
/* L0246 */ 
/* L0247 */   const [allInterns, setAllInterns] = useState([]);
/* L0248 */   // REST API - TECH UPDATES
/* L0249 */ 
/* L0250 */ const [techUpdates, setTechUpdates] = useState([]);
/* L0251 */ const [apiLoading, setApiLoading] = useState(false);
/* L0252 */ const [apiError, setApiError] = useState('');
/* L0253 */ const [lastUpdated, setLastUpdated] = useState('');
/* L0254 */ 
/* L0255 */   // TASK 6 - AI ASSISTANT CHAT
/* L0256 */   const [aiMessages, setAiMessages] = useState([
/* L0257 */     {
/* L0258 */       id: 'welcome',
/* L0259 */       role: 'model',
/* L0260 */       text: 'Hi! I am Megthiran AI. Ask me about programming, your internship tasks, Java, web development, or learning plans.',
/* L0261 */     },
/* L0262 */   ]);
/* L0263 */   const [aiInput, setAiInput] = useState('');
/* L0264 */   const [aiLoading, setAiLoading] = useState(false);
/* L0265 */     // TASK 5 - OFFLINE-FIRST, NOTIFICATIONS & BACKGROUND SYNC
/* L0266 */   const [isOnline, setIsOnline] = useState(true);
/* L0267 */   const [pendingSyncCount, setPendingSyncCount] = useState(0);
/* L0268 */ 
/* L0269 */   const saveCache = async (key, value) => {
/* L0270 */     try {
/* L0271 */       await AsyncStorage.setItem(key, JSON.stringify(value));
/* L0272 */     } catch (e) {
/* L0273 */       console.log('Cache save error:', e);
/* L0274 */     }
/* L0275 */   };
/* L0276 */ 
/* L0277 */   const loadCache = async (key, fallback = null) => {
/* L0278 */     try {
/* L0279 */       const raw = await AsyncStorage.getItem(key);
/* L0280 */       return raw ? JSON.parse(raw) : fallback;
/* L0281 */     } catch (e) {
/* L0282 */       console.log('Cache load error:', e);
/* L0283 */       return fallback;
/* L0284 */     }
/* L0285 */   };
/* L0286 */ 
/* L0287 */   const enqueueSyncAction = async (action) => {
/* L0288 */     const queue = await loadCache(CACHE_KEYS.SYNC_QUEUE, []);
/* L0289 */     const updated = [...queue, { ...action, queuedAt: Date.now() }];
/* L0290 */     await saveCache(CACHE_KEYS.SYNC_QUEUE, updated);
/* L0291 */     setPendingSyncCount(updated.length);
/* L0292 */   };
/* L0293 */ 
/* L0294 */   const scheduleLocalNotification = async (title, body) => {
/* L0295 */     try {
/* L0296 */       const { status } = await Notifications.requestPermissionsAsync();
/* L0297 */       if (status !== 'granted') return;
/* L0298 */       await Notifications.scheduleNotificationAsync({
/* L0299 */         content: { title, body },
/* L0300 */         trigger: null, // Immediate local notification
/* L0301 */       });
/* L0302 */     } catch (e) {
/* L0303 */       console.log('Notification error:', e);
/* L0304 */     }
/* L0305 */   };
/* L0306 */ 
/* L0307 */   const flushSyncQueue = async () => {
/* L0308 */     const queue = await loadCache(CACHE_KEYS.SYNC_QUEUE, []);
/* L0309 */     if (!queue.length || !auth.currentUser) return;
/* L0310 */ 
/* L0311 */     const remaining = [];
/* L0312 */     for (const item of queue) {
/* L0313 */       try {
/* L0314 */         if (item.type === 'TOGGLE_TASK') {
/* L0315 */           await updateDoc(doc(db, 'tasks', item.taskId), {
/* L0316 */             completed: item.completed,
/* L0317 */             updatedAt: serverTimestamp(),
/* L0318 */           });
/* L0319 */         } else if (item.type === 'TOGGLE_LESSON') {
/* L0320 */           await setDoc(
/* L0321 */             doc(db, 'learningProgress', item.userId),
/* L0322 */             {
/* L0323 */               userId: item.userId,
/* L0655 */ const fetchTechUpdates = async () => {
/* L0656 */   setApiLoading(true);
/* L0657 */   setApiError('');
/* L0658 */ 
/* L0659 */   try {
/* L0660 */     const response = await fetch(
/* L0661 */       'https://hacker-news.firebaseio.com/v0/topstories.json'
/* L0662 */     );
/* L0663 */ 
/* L0664 */     if (!response.ok) {
/* L0665 */       throw new Error('Failed to fetch updates');
/* L0666 */     }
/* L0667 */ 
/* L0668 */     const ids = await response.json();
/* L0669 */ 
/* L0670 */     const stories = await Promise.all(
/* L0671 */       ids.slice(0, 20).map(async id => {
/* L0672 */         const res = await fetch(
/* L0673 */           `https://hacker-news.firebaseio.com/v0/item/${id}.json`
/* L0674 */         );
