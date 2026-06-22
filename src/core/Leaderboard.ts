import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, onValue, query, orderByChild, limitToLast } from "firebase/database";

const firebaseConfig = {
  // Mock config for architectural setup
  apiKey: "AIzaSyDummyKey",
  authDomain: "neon-velocity.firebaseapp.com",
  databaseURL: "https://neon-velocity-default-rtdb.firebaseio.com",
  projectId: "neon-velocity",
  storageBucket: "neon-velocity.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

export class Leaderboard {
    private db;

    constructor() {
        const app = initializeApp(firebaseConfig);
        this.db = getDatabase(app);
    }

    public async saveScore(username: string, score: number) {
        try {
            await set(ref(this.db, 'leaderboard/' + username), {
                username,
                score,
                timestamp: Date.now()
            });
        } catch (e) {
            console.warn("Firebase not configured correctly, score not saved locally.", e);
        }
    }

    public getScores(callback: (scores: any[]) => void) {
        const scoresRef = query(ref(this.db, 'leaderboard'), orderByChild('score'), limitToLast(10));
        onValue(scoresRef, (snapshot) => {
            const data = snapshot.val();
            const scores = data ? Object.values(data).sort((a: any, b: any) => b.score - a.score) : [];
            callback(scores);
        });
    }
}
