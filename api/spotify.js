export default async function handler(req, res) {

  const client_id = "e89a8dcae1804ad1a9a7a94e92ef1c1d";
  const client_secret = "537213e4ea9f42548fa7a6bbdbe8cdcd";

  const basic = Buffer.from(client_id + ":" + client_secret).toString("base64");

  // 🔥 důležité: string, ne URLSearchParams
  const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Authorization": "Basic " + basic,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: "grant_type=client_credentials"
  });

  const tokenText = await tokenRes.text();

  // 👇 debug (uvidíme přesně co Spotify vrací)
  if (!tokenRes.ok) {
    return res.status(500).send(tokenText);
  }

  const tokenData = JSON.parse(tokenText);
  const token = tokenData.access_token;

  const artistRes = await fetch(
    "https://api.spotify.com/v1/artists?ids=3WrFJ7ztbogyGnTHbHJFl2,6eUKZXaKkcviH0Ku9w2n3V",
    {
      headers: {
        "Authorization": "Bearer " + token
      }
    }
  );

  const artistText = await artistRes.text();

  return res.status(200).send(artistText);
}
