import { readFileSync } from "node:fs";
import { parse } from "csv-parse/sync";
import fs from "node:fs";

const filePath = "./src/games.csv";
const records: any[] = [];

function readCsv(filePath: string) {
  try {
    const fileContent = readFileSync(filePath, "utf8");
    //console.log('CSV file content:', fileContent);

    const data = parse(fileContent, {
      columns: true,
      skip_empty_lines: true,
      encoding: "utf8",
    });

    data.forEach((row: any) => {
      records.push(row);
    });
  } catch (error) {
    console.error("Error reading or parsing the CSV file:", error);
    return [];
  }
}

function getAverage() {
  let sum = 0;
  records.forEach((element) => {
    sum += parseFloat(element.értékelés);
  });
  let average = sum / records.length;
  console.log(`Az átlag: ${sum / records.length}`);
  return average;
}

function sortRecords() {
  records.sort((a, b) => parseFloat(b.értékelés) - parseFloat(a.értékelés));
  console.log("\nRendezett lista:");
  records.forEach((element) => {
    console.log(`${element.név} - ${element.értékelés}`);
  });
}

function writeJson() {
  let average = getAverage();
  let json = '{\n "average": ' + average + ',\n "games": [\n';
  records.forEach(element => {
    json += `  { "name": "${element.név}", "rating": ${element.értékelés} },\n`;
  });
  json = json.slice(0, -2) + "\n ]\n}";
  console.log("\nJSON formátumú adat:");
  console.log(json);
  fs.writeFileSync("public/ratings.json", json);
}

function main() {
  readCsv(filePath);
  getAverage();
  sortRecords();
  writeJson();
}

main();
