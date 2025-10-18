const http = require("http");

const animals = [
  { name: "Lion", type: "Mammal", habitat: "Savannah" },
  { name: "Eagle", type: "Bird", habitat: "Mountains" },
  { name: "Shark", type: "Fish", habitat: "Ocean" },
];

const cars = [
  { brand: "Toyota", model: "Corolla", year: 2020 },
  { brand: "BMW", model: "X5", year: 2022 },
  { brand: "Tesla", model: "Model 3", year: 2023 },
];

const motorcycle = [
  { brand: "Yamaha", model: "MT-07", engine: "689cc" },
  { brand: "Honda", model: "CBR600RR", engine: "599cc" },
  { brand: "Ducati", model: "Monster 821", engine: "821cc" },
];

const server = http.createServer((req, res) => {
  if (req.url === "/cars") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(cars));
  } else if (req.url === "/animals") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(animals));
  } else if (req.url === "/motorcycle") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(motorcycle));
  }
  console.log(req);
});
const PORT = 8080;
server.listen(PORT || 8080, () => {
  console.log(`Server is running on port ${PORT}`);
});
