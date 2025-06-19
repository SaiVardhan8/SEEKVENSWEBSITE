import { NextRequest, NextResponse } from 'next/server';
import db from "@/lib/db";
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch all events
export async function GET() {
    try {
        const events = await db('events_data')
            .select('id', 'event_title', 'event_description', 'event_image', 'event_location',  'event_category', 'created_at');
        
        return NextResponse.json(events);
    } catch (error) {
        console.error('Error fetching events:', error);
        return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        console.log('Entered POST request to /api/events');
        const formData = await request.formData();
        const event_title = formData.get('event_title') as string;
        const event_description = formData.get('event_description') as string;
        const event_location = formData.get('event_location') as string;
        // const event_date = formData.get('event_date') as string;
        // const event_time = formData.get('event_time') as string;
        const event_category = formData.get('event_category') as string;
        // const max_attendees = formData.get('max_attendees') as string;
        const imageFile = formData.get('image') as File | null;

        // Validation
        if (!event_title || !event_description || !event_location || !event_category) {
            return NextResponse.json(
                { error: 'Missing required fields: event_title, event_description, event_location, and event_category are required' },
                { status: 400 }
            );
        }

        let imagePath = '';

        // Handle image upload if provided
        if (imageFile && imageFile.size > 0) {
            // Validate file type
            if (!imageFile.type.startsWith('image/')) {
                return NextResponse.json(
                    { error: 'Only image files are allowed' },
                    { status: 400 }
                );
            }

            // Validate file size (5MB limit)
            if (imageFile.size > 5 * 1024 * 1024) {
                return NextResponse.json(
                    { error: 'File size must be less than 5MB' },
                    { status: 400 }
                );
            }

            try {
                // Create unique filename
                const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
                const ext = path.extname(imageFile.name);
                const filename = `event-${uniqueSuffix}${ext}`;

                // Create upload directory
                const uploadDir = path.join(process.cwd(), 'public', 'event_images');
                await mkdir(uploadDir, { recursive: true });

                // Save file
                const bytes = await imageFile.arrayBuffer();
                const buffer = Buffer.from(bytes);
                const filePath = path.join(uploadDir, filename);
                await writeFile(filePath, buffer);

                // Set image path for database
                imagePath = `/event_images/${filename}`;
            } catch (uploadError) {
                console.error('Error uploading image:', uploadError);
                return NextResponse.json(
                    { error: 'Failed to upload image' },
                    { status: 500 }
                );
            }
        }

        // Create new event with current date
        const newEvent = {
            event_title: event_title.trim(),
            event_description: event_description.trim(),
            event_image: imagePath,
            event_location: event_location.trim(),
            // event_date: event_date || null,
            // event_time: event_time || null,
            event_category: event_category.trim(),
            // max_attendees: max_attendees ? parseInt(max_attendees) : null,
            created_at: new Date().toISOString().split('T')[0] // Format: YYYY-MM-DD
        };

        const [insertedId] = await db('events_data').insert(newEvent).returning('id');
        
        // Fetch the newly created event
        const createdEvent = await db('events_data')
            .select('id', 'event_title', 'event_description', 'event_image', 'event_location',  'event_category', 'created_at')
            .where('id', insertedId.id || insertedId)
            .first();

        return NextResponse.json(createdEvent, { status: 201 });
    } catch (error) {
        console.error('Error creating event:', error);
        return NextResponse.json({ error: 'Failed to create event' }, { status: 500 });
    }
}