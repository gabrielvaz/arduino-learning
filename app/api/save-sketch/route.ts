import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
    try {
        const { code, filename } = await request.json();

        if (!code || !filename) {
            return NextResponse.json({ error: 'Code and filename are required' }, { status: 400 });
        }

        // Define sketch directory (inside user's home or specific workspace)
        // For this context, we save in a 'sketches' folder in the project root for easy access
        const sketchesDir = path.join(process.cwd(), '..', 'arduino-sketches');
        const sketchFolder = path.join(sketchesDir, filename);

        // Create directories if they don't exist
        if (!fs.existsSync(sketchesDir)) {
            fs.mkdirSync(sketchesDir);
        }
        if (!fs.existsSync(sketchFolder)) {
            fs.mkdirSync(sketchFolder);
        }

        // Arduino sketches need the file to be named same as folder: filename/filename.ino
        const filePath = path.join(sketchFolder, `${filename}.ino`);

        fs.writeFileSync(filePath, code);

        return NextResponse.json({ success: true, path: filePath });
    } catch (error) {
        console.error('Error saving sketch:', error);
        return NextResponse.json({ error: 'Failed to save sketch' }, { status: 500 });
    }
}
