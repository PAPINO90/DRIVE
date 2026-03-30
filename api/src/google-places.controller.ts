import { Controller, Get, Query } from '@nestjs/common';
import fetch from 'node-fetch';

@Controller('google-places')
export class GooglePlacesController {
  @Get('search')
  async search(@Query('region') region: string) {
    if (!region) {
      return { error: 'Region is required' };
    }
    const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
    console.log('GOOGLE_API_KEY utilisé:', GOOGLE_API_KEY);
    if (!GOOGLE_API_KEY) {
      return { error: 'Google API key not configured' };
    }
    const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=auto+ecole+${encodeURIComponent(region)}&key=${GOOGLE_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    console.log('Réponse Google Places:', JSON.stringify(data));
    return data;
  }
}
