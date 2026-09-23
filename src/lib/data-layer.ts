import { supabase } from '@/lib/supabase';
import { cityConstructionData } from '@/data/cityData';
import { stampDutyRates } from '@/data/stampDuty';

// Feature flag for gradual migration
const USE_NORMALIZED_DB = true;

export async function getConstructionCost(city?: string) {
  if (city) {
    const match = cityConstructionData.find(c => c.city.toLowerCase() === city.toLowerCase());
    if (match) {
      return {
        ...match,
        last_updated: new Date().toISOString()
      };
    }
    return null;
  }
  
  return cityConstructionData.map(c => ({
    ...c,
    last_updated: new Date().toISOString()
  })).sort((a, b) => a.city.localeCompare(b.city));
}

export async function getMaterialPrices(state?: string) {
  if (USE_NORMALIZED_DB) {
    let query = supabase
      .from('material_prices_data')
      .select(`
        cement, steel, sand, brick, last_updated,
        states!inner(name)
      `);
      
    if (state) {
      // Escape LIKE/ILIKE wildcards in user-supplied input so `%`/`_` can't
      // be used to broaden the match beyond an exact (case-insensitive) name.
      const escapedState = state.replace(/[%_\\]/g, (char) => `\\${char}`);
      query = query.ilike('states.name', escapedState);
    }
    
    const { data, error } = await query;
    if (error) throw error;
    
    if (state && data.length > 0) {
      const row: any = data[0];
      return {
        state: row.states.name,
        cement: row.cement,
        steel: row.steel,
        sand: row.sand,
        brick: row.brick,
        last_updated: row.last_updated
      };
    } else if (state) {
      return null;
    }
    
    return data.map((row: any) => ({
      state: row.states.name,
      cement: row.cement,
      steel: row.steel,
      sand: row.sand,
      brick: row.brick,
      last_updated: row.last_updated
    })).sort((a: any, b: any) => a.state.localeCompare(b.state));
  } else {
    let query = supabase
      .from('material_prices')
      .select('state, cement, steel, sand, brick, last_updated');
      
    if (state) {
      const { data, error } = await query.ilike('state', state).single();
      if (error && error.code !== 'PGRST116') throw error;
      return error ? null : data;
    }
    
    const { data, error } = await query.order('state');
    if (error) throw error;
    return data;
  }
}

export async function getStampDuty(state?: string) {
  if (state) {
    const match = stampDutyRates.find(s => s.state.toLowerCase() === state.toLowerCase());
    if (match) {
      return {
        state: match.state,
        male: match.stampDutyMale,
        female: match.stampDutyFemale,
        registration_fee: match.registrationFee,
        registration_fee_cap: match.registrationFeeCap,
        last_updated: match.lastVerified
      };
    }
    return null;
  }
  
  return stampDutyRates.map(match => ({
    state: match.state,
    male: match.stampDutyMale,
    female: match.stampDutyFemale,
    registration_fee: match.registrationFee,
    registration_fee_cap: match.registrationFeeCap,
    last_updated: match.lastVerified
  })).sort((a, b) => a.state.localeCompare(b.state));
}
