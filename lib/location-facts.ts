export type CityFact = {
  population: string;
  landmark: string;
  neighbourhood: string;

};

const CITY_FACTS: Record<string, CityFact> = {
  Calgary: {
    population: "1.3M in the metro",
    landmark: "Stephen Avenue walk",
    neighbourhood: "Beltline shops and industrial bays",
  },
  Winnipeg: {
    population: "750k metro",
    landmark: "The Exchange District",
    neighbourhood: "Portage Avenue retail and St. Boniface strips",
  },
  Edmonton: {
    population: "1M metro",
    landmark: "Whyte Avenue",
    neighbourhood: "Ice District towers and suburban power centres",
  },
  Ottawa: {
    population: "1M metro",
    landmark: "ByWard Market",
    neighbourhood: "Sparks Street corridors and Kanata business parks",
  },
  Montreal: {
    population: "4M metro",
    landmark: "Saint-Laurent Boulevard",
    neighbourhood: "Plateau boutiques and Griffintown lofts",
  },
  Laval: {
    population: "440k city",
    landmark: "Carrefour Laval retail ring",
    neighbourhood: "Chomedey plazas and industrial flex space",
  },
  Hamilton: {
    population: "770k metro",
    landmark: "James Street North",
    neighbourhood: "Ancaster power centres and waterfront conversions",
  },
  "St Catharines": {
    population: "140k city",
    landmark: "Port Dalhousie waterfront",
    neighbourhood: "Glendale retail and QEW corridor plazas",
  },
  Markham: {
    population: "340k city",
    landmark: "Pacific Mall district",
    neighbourhood: "Downtown Markham towers and Highway 7 retail",
  },
  "North York": {
    population: "Toronto district",
    landmark: "Yonge and Sheppard cluster",
    neighbourhood: "Finch corridor shops and office podiums",
  },
  "London, Ontario": {
    population: "430k metro",
    landmark: "Richmond Row",
    neighbourhood: "Masonville retail and industrial parks",
  },
  "Surrey, BC": {
    population: "620k city",
    landmark: "City Centre SkyTrain hub",
    neighbourhood: "Whalley storefronts and South Surrey strip malls",
  },
  Mississauga: {
    population: "770k city",
    landmark: "Square One district",
    neighbourhood: "Airport corporate parks and Erin Mills plazas",
  },
  Toronto: {
    population: "6.7M metro",
    landmark: "Queen Street West",
    neighbourhood: "Financial core towers and neighbourhood main streets",
  },
  Halifax: {
    population: "480k metro",
    landmark: "Barrington Street",
    neighbourhood: "Dartmouth crossings and Bayers Lake retail",
  },
  Regina: {
    population: "260k metro",
    landmark: "Victoria Avenue",
    neighbourhood: "East end plazas and warehouse showrooms",
  },
  Vancouver: {
    population: "2.6M metro",
    landmark: "Gastown heritage fronts",
    neighbourhood: "Broadway medical rows and Marine Drive shops",
  },
  Vaughan: {
    population: "330k city",
    landmark: "Vaughan Mills corridor",
    neighbourhood: "Maple main street and industrial flex near the 400",
  },
  Etobicoke: {
    population: "Toronto district",
    landmark: "The Kingsway village",
    neighbourhood: "Islington Village and Queensway plazas",
  },
  Barrie: {
    population: "150k city",
    landmark: "Downtown Dunlop Street",
    neighbourhood: "Big Box strips on Mapleview and industrial bays",
  },
  Woodbridge: {
    population: "Vaughan community",
    landmark: "Woodbridge Avenue shops",
    neighbourhood: "the Highway 7 retail and auto district",
  },
  Thornhill: {
    population: "Markham/Vaughan border",
    landmark: "Yonge Street strip",
    neighbourhood: "Promenade-adjacent plazas and medical offices",
  },
  Abbotsford: {
    population: "160k city",
    landmark: "Historic downtown Montrose",
    neighbourhood: "Sumas Way retail and airport road warehouses",
  },
};

const AREA_ALIASES: Record<string, string> = {
  "London Ontario": "London, Ontario",
  "Surrey BC": "Surrey, BC",
};

export function factsForPage(area: string, kind: "city"): CityFact | undefined {
  if (kind !== "city") return undefined;
  const key = AREA_ALIASES[area] ?? area;
  return CITY_FACTS[key];
}
