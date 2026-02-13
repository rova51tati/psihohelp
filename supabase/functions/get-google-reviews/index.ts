const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get('google_maps');
    if (!apiKey) {
      console.error('google_maps secret not configured');
      return new Response(
        JSON.stringify({ success: false, error: 'Google Maps API key not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Step 1: Find the place using Text Search (legacy)
    const searchUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent('EVA Psihologie Servicii Profesionale de Psihologie')}&language=ro&key=${apiKey}`;
    
    const searchResponse = await fetch(searchUrl);
    const searchData = await searchResponse.json();

    console.log('Search status:', searchData.status);

    if (searchData.status !== 'OK' || !searchData.results?.length) {
      console.error('Place search failed:', searchData.status, searchData.error_message);
      return new Response(
        JSON.stringify({ success: false, error: `Place search failed: ${searchData.status}` }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const placeId = searchData.results[0].place_id;
    console.log('Found place ID:', placeId);

    // Step 2: Get place details with reviews
    const detailsUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,rating,user_ratings_total,reviews&language=ro&reviews_sort=newest&key=${apiKey}`;
    
    const detailsResponse = await fetch(detailsUrl);
    const detailsData = await detailsResponse.json();

    if (detailsData.status !== 'OK') {
      console.error('Place details failed:', detailsData.status, detailsData.error_message);
      return new Response(
        JSON.stringify({ success: false, error: `Place details failed: ${detailsData.status}` }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const place = detailsData.result;
    const reviews = (place.reviews || []).map((review: any) => ({
      name: review.author_name || 'Anonim',
      photoUrl: review.profile_photo_url || null,
      rating: review.rating || 5,
      text: review.text || '',
      relativeTime: review.relative_time_description || '',
    }));

    return new Response(
      JSON.stringify({
        success: true,
        placeId,
        displayName: place.name,
        rating: place.rating,
        totalReviews: place.user_ratings_total,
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
