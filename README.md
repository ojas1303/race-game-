# 🏁 BlockRace — Real-Time On-Chain Racing Game  

**BlockRace** is a real-time blockchain racing game built to showcase **Monad’s low latency and high transaction throughput (TPS)**. It’s a simple yet powerful demo that proves on-chain games can feel instant, transparent, and fair.  

---

## 🚀 Concept  

In BlockRace, every player joins the race by calling the smart contract function `joinRace()`.  
Each move forward is another transaction through `moveForward()`, which increases the player’s position by **+1**.  

The contract emits events like `PlayerMoved` and `RaceWon`, allowing the frontend to update a **live leaderboard** using event listeners.  
The first player to reach the target position (e.g., position 10) wins, and the race automatically ends for everyone.  

All gameplay logic is fully **on-chain** — no servers, no databases, just smart contracts and events.  
Each move is transparent, verifiable, and recorded immutably.  

---

## ⚙️ Tech Stack  

| Layer | Tool |
|-------|------|
| **Smart Contract** | Solidity (0.8.20) |
| **Network** | Monad Testnet |
| **Frontend** | HTML + JavaScript |
| **Web3 Library** | ethers.js |
| **Core Features** | Live event updates, player tracking, on-chain fairness |

---

## 💡 Why It Matters  

BlockRace highlights how **fast and scalable blockchains** like Monad can unlock new types of decentralized applications — especially in gaming.  
On Monad, transactions finalize almost instantly, making the experience feel like a **real-time on-chain race**.  

This project demonstrates the potential of combining **speed, transparency, and decentralization** to create games without trust or latency issues.  

---

## 🔮 Future Enhancements  

- 🏆 NFT trophies for winners  
- 💰 ERC20-based betting or staking  
- 🧩 Animated race dashboard  
- 🕹️ Multi-round tournaments  

---

### ⚡ Summary  

_BlockRace turns blockchain transactions into an interactive, real-time experience — proving that fast L1s like Monad can make decentralized gaming seamless, fun, and fair._  
