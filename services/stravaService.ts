import { WorkoutDay } from "../types";
import { StravaConnection } from "../types";

// NOTE: This is a simulated API endpoint. In a real application, you would use the official Strava API URL.
const STRAVA_API_URL = "https://www.strava.com/api/v3/activities";

/**
 * Uploads a completed workout to Strava.
 * In a real-world scenario, this would make an actual API call.
 * For this demo, we simulate the call and potential errors.
 *
 * @param workout The workout day object.
 * @param summary The AI-generated summary of the workout.
 * @param durationInSeconds The total duration of the workout.
 * @param connection The Strava connection object with the access token.
 */
export const uploadWorkoutToStrava = async (
    workout: WorkoutDay,
    summary: string,
    durationInSeconds: number,
    connection: StravaConnection
): Promise<{ success: boolean; message: string }> => {
    
    console.log("Preparing to upload workout to Strava...");

    const activityData = {
        name: workout.title,
        type: "WeightTraining",
        elapsed_time: durationInSeconds,
        description: summary,
        start_date_local: new Date().toISOString(),
    };

    try {
        // In a real app, you would use a library like `fetch` or `axios`
        // const response = await fetch(STRAVA_API_URL, {
        //     method: 'POST',
        //     headers: {
        //         'Authorization': `Bearer ${connection.accessToken}`,
        //         'Content-Type': 'application/json'
        //     },
        //     body: JSON.stringify(activityData)
        // });
        
        // if (!response.ok) {
        //     const errorData = await response.json();
        //     throw new Error(errorData.message || 'Failed to upload to Strava');
        // }

        // SIMULATE API CALL
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network latency

        console.log("Simulated Strava Upload Payload:", activityData);

        // Simulate a potential error for demonstration
        if (connection.accessToken.includes('invalid')) {
            throw new Error("Invalid access token. Please reconnect.");
        }

        console.log("Workout successfully uploaded to Strava.");
        return { success: true, message: "Workout uploaded to Strava!" };

    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        console.error("Error uploading to Strava:", errorMessage);
        return { success: false, message: `Strava Upload Failed: ${errorMessage}` };
    }
};
