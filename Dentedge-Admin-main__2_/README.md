# 1. Create Vite + React Project

npm create vite@latest my-react-app

**Framework:** React  
**Variant:** JavaScript  

cd my-react-app  
npm install  
npm run dev  


# 2. Install Tailwind CSS v4 + Vite Plugin

npm install tailwindcss @tailwindcss/vite  


# 3. Configure Vite

**vite.config.js**

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});


# 4. Import Tailwind CSS

**src/index.css**

@import "tailwindcss";


# 5. Use Tailwind in React

**src/App.jsx**

const App = () => {
  return (
    <div className="flex items-center justify-center h-screen text-5xl text-blue-400 font-bold underline">
      App
    </div>
  );
};

export default App;


# 6. Start Dev Server

npm run dev
