// Your projects. Edit the text here and refresh the page.
//
// name     shown in the collection and on the player
// line     one short sentence
// text     the longer description
// facts    two [number, meaning] pairs
// flow     four short steps for "how it works"
// pattern  the fabric swatch, written as a CSS background
// live     optional: leave it out if there is no live site

const PROJECTS = [
  {
    name: 'CloudShadow',
    image: 'img/cloudshadow.webp',
    alt: 'Night skyline of Indian services under cloud companies, with AWS switched off',
    pattern: 'repeating-linear-gradient(90deg, #3a2264 0 9px, #f6c667 9px 13px, #3a2264 13px 22px)',
    line: 'See which Indian services go dark if a cloud company fails.',
    text: "In December 2026 an Azure outage hit IndiGo's check-in systems and 287 flights were cancelled. CloudShadow makes those hidden links visible for 50 services across 8 sectors.",
    facts: [['22 of 50', 'services could be affected if AWS went down (28 Dec 2026 scan)'], ['Weekly', 'scans run and publish themselves']],
    flow: ['50 services', 'Python scanner', 'Scored clues', 'Next.js site'],
    stack: 'Python, Next.js, GitHub Actions, SQLite',
    code: 'https://github.com/Soumya-205/CloudShadow',
    live: 'https://cloudshadow.vercel.app/'
  },
  {
    name: 'ArthaSetu',
    image: 'img/arthasetu.webp',
    alt: 'Graph of the paths the agents took over 40 runs',
    pattern: 'repeating-linear-gradient(0deg, rgba(120,160,98,.5) 0 12px, transparent 12px 24px), repeating-linear-gradient(90deg, rgba(120,160,98,.5) 0 12px, transparent 12px 24px), #fdf9ec',
    line: 'An AI assistant that helps banks win new customers and get existing ones to go digital.',
    text: "Branch managers have to bring in new customers and also get existing ones to try digital products. ArthaSetu has an agent for each job.<br><br>When someone avoids digital banking, the reason matters. Some people haven't had much exposure to it. Others know about it but need a good reason to switch. ArthaSetu works out which one it is from signals like education, income and how often they log in, never from where they live. Then it changes how it talks: simple benefits for one, a detailed comparison for the other. It's a working prototype, tested with made-up customers.",
    facts: [['2 agents', 'one for new customers, one for existing ones'], ['67%', 'of 39 scripted test runs were decided by simple rules, with no LLM needed']],
    flow: ['New or existing customer', 'Signals vote on the reason', 'LLM decides if they disagree', 'Answer from bank product info'],
    stack: 'LangGraph, Mistral, Ollama, ChromaDB, SQLite',
    code: 'https://github.com/Soumya-205/ArthaSetu'
  },
  {
    name: 'ImbalanceCRT',
    image: 'img/imbalancecrt.webp',
    alt: 'Chart of false positive change at four class ratios',
    pattern: 'radial-gradient(circle, #111 4px, transparent 4.6px) 0 0 / 18px 18px, #fff',
    line: 'Why a NeurIPS 2025 method struggles when one class is rare.',
    text: "I tested Conformal Risk Training on fraud and loan data. Its advantage didn't carry over, so I traced the cause to its loss function and used that to predict where it would fail on a third dataset.",
    facts: [['+4.09 pp', 'more false alarms than the simpler method on loans at 1% positives'], ['4 of 4', 'outcomes predicted correctly on the third dataset']],
    flow: ['Stress test', 'Find the cause', 'Try a fix', 'Predict on new data'],
    stack: 'PyTorch, scikit-learn, pandas, SciPy',
    code: 'https://github.com/Soumya-205/ImbalanceCRT'
  },
  {
    name: 'DeVault',
    image: 'img/devault.webp',
    alt: 'Dashboard with one of three nodes offline',
    pattern: 'repeating-conic-gradient(#111 0 25%, #f3eef0 0 50%) 0 0 / 23px 28px',
    line: 'A distributed store that keeps answering when a node goes down.',
    text: 'Built on raw TCP sockets with no distributed systems libraries. Keys sit on a hash ring, every write is copied to a second node, and a restarted node catches up on what it missed.',
    facts: [['3 nodes', 'with read and write failover'], ['5 seconds', 'between heartbeat checks']],
    flow: ['Dashboard', 'Flask API', 'Hash ring', 'Primary and backup'],
    stack: 'Python, TCP sockets, Flask, React',
    code: 'https://github.com/Soumya-205/DeVault'
  },
  {
    name: 'Moodify',
    image: 'img/moodify.webp',
    alt: 'Chat on the left and a list of songs for a happy mood on the right',
    pattern: 'repeating-linear-gradient(45deg, #f29ac4 0 9px, #c8551d 9px 18px)',
    line: 'Type how you feel, get songs and films to match.',
    text: 'A local LLaMA 3 model reads the mood in your message. Songs are matched on audio features with cosine similarity, and films by genre and rating.',
    facts: [['9,200', 'English tracks, filtered from 114,000'], ['5 moods', 'read from plain language']],
    flow: ['Your message', 'Mood from LLaMA 3', 'Song and film match', 'Top 5 of each'],
    stack: 'Flask, scikit-learn, LLaMA 3, TMDB API',
    code: 'https://github.com/Soumya-205/Moodify'
  },
  {
    name: 'RAG Project',
    image: 'img/rag.webp',
    alt: 'The app answering a question about regression analysis',
    pattern: 'repeating-linear-gradient(0deg, transparent 0 15px, #2a64a8 15px 17px), #dbeafa',
    line: 'Ask questions about any PDF, fully offline.',
    text: 'It splits a PDF into chunks, finds the three closest to your question, and has Llama 3 answer from those. Nothing leaves your computer.',
    facts: [['0', 'cloud APIs used'], ['3 chunks', 'retrieved for each answer']],
    flow: ['PDF', 'Chunks and embeddings', 'ChromaDB search', 'Llama 3 answer'],
    stack: 'LangChain, ChromaDB, Ollama, Flask',
    code: 'https://github.com/Soumya-205/RAG_PROJECT'
  }
];
