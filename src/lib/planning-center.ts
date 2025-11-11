// Server-side function to fetch sermons from Planning Center API
// This keeps API credentials secure on the server

const PLANNING_CENTER_API_BASE = 'https://api.planningcenteronline.com/services/v2';

export interface PlanningCenterSermon {
  id: string;
  type: string;
  attributes: {
    title: string;
    description?: string;
    date: string;
    audio_url?: string;
    video_url?: string;
    video_thumbnail_url?: string;
    audio_length?: number;
    transcript?: string;
  };
  relationships?: {
    speaker?: {
      data?: {
        id: string;
        type: string;
      };
    };
  };
}

export interface PlanningCenterSermonWithSpeaker extends PlanningCenterSermon {
  speaker?: {
    name: string;
  };
}

export async function getPlanningCenterSermons(
  applicationId: string,
  secret: string,
  channelId: string = '5927'
): Promise<PlanningCenterSermonWithSpeaker[]> {
  try {
    // Create Basic Auth token
    const auth = Buffer.from(`${applicationId}:${secret}`).toString('base64');
    
    // Fetch sermons from the channel
    const response = await fetch(
      `${PLANNING_CENTER_API_BASE}/channels/${channelId}/messages`,
      {
        headers: {
          'Authorization': `Basic ${auth}`,
          'Content-Type': 'application/json',
        },
        next: { revalidate: 3600 }, // Cache for 1 hour
      }
    );

    if (!response.ok) {
      console.error(`Planning Center API error: ${response.status} ${response.statusText}`);
      return [];
    }

    const data = await response.json();
    const sermons: PlanningCenterSermon[] = data.data || [];

    // Fetch speaker information for each sermon
    const sermonsWithSpeakers = await Promise.all(
      sermons.map(async (sermon) => {
        if (sermon.relationships?.speaker?.data?.id) {
          try {
            const speakerResponse = await fetch(
              `${PLANNING_CENTER_API_BASE}/people/${sermon.relationships.speaker.data.id}`,
              {
                headers: {
                  'Authorization': `Basic ${auth}`,
                  'Content-Type': 'application/json',
                },
              }
            );
            
            if (speakerResponse.ok) {
              const speakerData = await speakerResponse.json();
              return {
                ...sermon,
                speaker: {
                  name: speakerData.data?.attributes?.name || 'Unknown',
                },
              };
            }
          } catch (error) {
            console.error('Error fetching speaker:', error);
          }
        }
        return sermon;
      })
    );

    return sermonsWithSpeakers;
  } catch (error) {
    console.error('Error fetching Planning Center sermons:', error);
    return [];
  }
}

