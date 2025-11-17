export const buildToolService = {
  getToolInfo: (toolName) => {
    const tools = {
      vite: {
        name: 'Vite',
        installCommand: 'npm create vite@latest',
        devCommand: 'npm run dev',
        buildCommand: 'npm run build',
        configFile: 'vite.config.js'
      },
      cra: {
        name: 'Create React App',
        installCommand: 'npx create-react-app my-app',
        devCommand: 'npm start',
        buildCommand: 'npm run build',
        configFile: 'package.json (no config file)'
      },
      webpack: {
        name: 'Webpack',
        installCommand: 'npm install webpack webpack-cli',
        devCommand: 'npm run dev',
        buildCommand: 'npm run build',
        configFile: 'webpack.config.js'
      }
    };
    return tools[toolName] || null;
  },

  compareTools: () => {
    return {
      speed: { vite: 5, cra: 3, webpack: 2 },
      config: { vite: 5, cra: 5, webpack: 2 },
      ecosystem: { vite: 4, cra: 5, webpack: 5 }
    };
  }
};

