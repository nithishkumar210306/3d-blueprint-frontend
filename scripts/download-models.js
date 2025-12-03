const fs = require("fs");
const path = require("path");
const https = require("https");
const { execSync } = require("child_process");

const models = [
  {
    name: "modern-office",
    url: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/BoxAnimated/glTF/BoxAnimated.gltf",
  },
  {
    name: "skyscraper",
    url: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Box/glTF/Box.gltf",
  },
  {
    name: "residential-house",
    url: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/BoxTextured/glTF/BoxTextured.gltf",
  },
  {
    name: "shopping-mall",
    url: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Duck/glTF/Duck.gltf",
  },
  {
    name: "school",
    url: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/CesiumMilkTruck/glTF/CesiumMilkTruck.gltf",
  },
  {
    name: "restaurant",
    url: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Cube/glTF/Cube.gltf",
  },
];

const downloadFile = (url, dest) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https
      .get(url, (response) => {
        response.pipe(file);
        file.on("finish", () => {
          file.close();
          resolve();
        });
      })
      .on("error", (err) => {
        fs.unlink(dest, () => {
          reject(err);
        });
      });
  });
};

async function main() {
  const modelsDir = path.join(__dirname, "public", "models", "buildings");

  if (!fs.existsSync(modelsDir)) {
    fs.mkdirSync(modelsDir, { recursive: true });
  }

  for (const model of models) {
    const modelPath = path.join(modelsDir, `${model.name}.gltf`);
    console.log(`Downloading ${model.name}...`);
    await downloadFile(model.url, modelPath);
  }

  console.log("All models downloaded successfully!");
}

main().catch(console.error);
