const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

const fallbackResponse = (reason: string) => new Response(
  JSON.stringify({ success: false, reason, reviews: [] }),
  { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
);

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get('google_maps');
    if (!apiKey) {
      // Google reviews are optional: let the frontend show its local testimonials.
      return fallbackResponse('not_configured');
    }

    // Step 1: Find the place using Text Search (New)
    const searchResponse = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'places.id,places.displayName',
      },
      body: JSON.stringify({
        textQuery: 'EVA Psihologie Servicii Profesionale de Psihologie',
        languageCode: 'ro',
      }),
    });

    const searchData = await searchResponse.json();
    console.log('Search response:', JSON.stringify(searchData));

    if (!searchData.places?.length) {
      console.error('No places found');
      return new Response(
        JSON.stringify({ success: false, error: 'Place not found' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const placeId = searchData.places[0].id;
    console.log('Found place ID:', placeId);

    // Step 2: Get place details with reviews using Place Details (New)
    const detailsResponse = await fetch(
      `https://places.googleapis.com/v1/places/${placeId}?languageCode=ro`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'displayName,rating,userRatingCount,reviews',
        },
      }
    );

    const detailsData = await detailsResponse.json();
    console.log('Details rating:', detailsData.rating, 'total:', detailsData.userRatingCount);

    const reviews = (detailsData.reviews || []).map((review: any) => ({
      name: review.authorAttribution?.displayName || 'Anonim',
      photoUrl: review.authorAttribution?.photoUri || null,
      rating: review.rating || 5,
      text: review.text?.text || review.originalText?.text || '',
      relativeTime: review.relativePublishTimeDescription || '',
    }));

    return new Response(
      JSON.stringify({
        success: true,
        placeId,
        displayName: detailsData.displayName?.text || '',
        rating: detailsData.rating,
        totalReviews: detailsData.userRatingCount,
        reviews,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error fetching reviews:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(
      JSON.stringify({ success: false, error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
