import { liveEvents, livePlacesOnFile } from "../../live-directory";
import { mapMarkersOnFile } from "../../map-markers";

export async function GET() {
  const [events, places] = await Promise.all([liveEvents(), livePlacesOnFile()]);
  return Response.json(mapMarkersOnFile(events, places));
}