import { v4 as uuidv4 } from "uuid";

const count = parseInt("30", 10);

for (let i = 0; i < count; i++) {
  console.log(uuidv4());
}
