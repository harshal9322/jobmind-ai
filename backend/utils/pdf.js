import { PdfReader } from "pdfreader";
import mammoth from "mammoth";
import path from "path";
import fs from "fs";
import os from "os";

async function extractResumeText(file) {
    if (!file) {
        throw new Error("Resume file is required.");
    }

    const extension = path.extname(file.originalname).toLowerCase();

    // ---------------- PDF ----------------

    if (extension === ".pdf") {
        // Save uploaded buffer temporarily
        const tempPath = path.join(
            os.tmpdir(),
            `${Date.now()}-${file.originalname}`
        );

        fs.writeFileSync(tempPath, file.buffer);

        const text = await new Promise((resolve, reject) => {
            let content = "";

            new PdfReader().parseFileItems(tempPath, (err, item) => {
                if (err) {
                    reject(err);
                    return;
                }

                if (!item) {
                    resolve(content.trim());
                    return;
                }

                if (item.text) {
                    content += item.text + " ";
                }
            });
        });

        fs.unlinkSync(tempPath);

        return text;
    }

    // ---------------- DOCX ----------------

    if (extension === ".docx") {
        const data = await mammoth.extractRawText({
            buffer: file.buffer,
        });

        return data.value.trim();
    }

    throw new Error("Only PDF and DOCX files are supported.");
}

export default extractResumeText;