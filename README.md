->Install Frontend Dependencies
Go into frontend:

cd frontend
npm install

Then return:

cd ..

->Install Signaling Server Dependencies
cd signaling-server
npm install
cd ..

->Install Replay Service Dependencies
cd replay-service
npm install
cd ..

->Install mediasoup Dependencies
cd mediasoup-sfu
npm install
cd ..

Run Services Individually (Development Mode)

Open 4 terminals.

->Terminal 1 — Frontend
cd frontend
npm run dev

Runs on:

http://localhost:3000

->Terminal 2 — Signaling Server
cd signaling-server
npm run dev

Runs on:

http://localhost:8080


-> Terminal 3 — Replay Service
cd replay-service
npm run dev

Runs on:

http://localhost:8090

-> Terminal 4 — mediasoup SFU
cd mediasoup-sfu
npm run dev

-> Open The Dashboard

Open browser:

http://localhost:3000

You should see:

4 video panels
replay button
robot controls
latency monitor


-------------------------------------------------

-> OPTIONAL — Run With Docker

From root project:

docker compose up --build

This starts:

frontend
signaling
replay
SFU
