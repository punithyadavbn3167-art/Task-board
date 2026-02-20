new ModuleFederationPlugin({
  name: "taskboard",
  filename: "remoteEntry.js",
  remotes: {
    shell: "shell@http://localhost:3000/remoteEntry.js"
  },
  exposes: {
    "./App": "./src/App.jsx"
  }
});
