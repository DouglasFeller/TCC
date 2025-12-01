import React, { useState } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup
} from 'react-simple-maps';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

// URL da topologia correta
const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

interface WorldMapProps {
  onCountryClick: (countryId: string, countryName: string) => void;
  itemsByCountry: Record<string, string>;
  mapType: 'filmes' | 'musicas' | 'livros';
}

// Mapeamento de países em inglês para português
const countryTranslations: Record<string, string> = {
  // América 
  'United States of America': 'Estados Unidos',
  'Canada': 'Canadá',
  'Mexico': 'México',
  'Guatemala': 'Guatemala',
  'Belize': 'Belize',
  'El Salvador': 'El Salvador',
  'Honduras': 'Honduras',
  'Nicaragua': 'Nicarágua',
  'Costa Rica': 'Costa Rica',
  'Panama': 'Panamá',
  'Cuba': 'Cuba',
  'Jamaica': 'Jamaica',
  'Haiti': 'Haiti',
  'Dominican Republic': 'República Dominicana',
  'Puerto Rico': 'Porto Rico',
  'Trinidad and Tobago': 'Trinidad e Tobago',
  'Bahamas': 'Bahamas',
  'Barbados': 'Barbados',
  'Saint Lucia': 'Santa Lúcia',
  'Grenada': 'Granada',
  'Saint Vincent and the Grenadines': 'São Vicente e Granadinas',
  'Antigua and Barbuda': 'Antígua e Barbuda',
  'Dominica': 'Dominica',
  'Saint Kitts and Nevis': 'São Cristóvão e Nevis',
  'Greenland': 'Groelândia',
  'Brazil': 'Brasil',
  'Argentina': 'Argentina',
  'Chile': 'Chile',
  'Colombia': 'Colômbia',
  'Peru': 'Peru',
  'Venezuela': 'Venezuela',
  'Uruguay': 'Uruguai',
  'Paraguay': 'Paraguai',
  'Bolivia': 'Bolívia',
  'Ecuador': 'Equador',
  'Guyana': 'Guiana',
  'Suriname': 'Suriname',
  'French Guiana': 'Guiana Francesa',

  // Europa
  'United Kingdom': 'Reino Unido',
  'France': 'França',
  'Germany': 'Alemanha',
  'Italy': 'Itália',
  'Spain': 'Espanha',
  'Portugal': 'Portugal',
  'Netherlands': 'Países Baixos',
  'Belgium': 'Bélgica',
  'Switzerland': 'Suíça',
  'Austria': 'Áustria',
  'Sweden': 'Suécia',
  'Norway': 'Noruega',
  'Denmark': 'Dinamarca',
  'Finland': 'Finlândia',
  'Ireland': 'Irlanda',
  'Greece': 'Grécia',
  'Poland': 'Polônia',
  'Hungary': 'Hungria',
  'Czech Republic': 'República Tcheca',
  'Slovakia': 'Eslováquia',
  'Slovenia': 'Eslovênia',
  'Croatia': 'Croácia',
  'Bosnia and Herzegovina': 'Bósnia e Herzegovina',
  'Serbia': 'Sérvia',
  'Montenegro': 'Montenegro',
  'North Macedonia': 'Macedônia do Norte',
  'Albania': 'Albânia',
  'Bulgaria': 'Bulgária',
  'Romania': 'Romênia',
  'Moldova': 'Moldávia',
  'Ukraine': 'Ucrânia',
  'Belarus': 'Bielorrússia',
  'Lithuania': 'Lituânia',
  'Latvia': 'Letônia',
  'Estonia': 'Estônia',
  'Russia': 'Rússia',
  'Iceland': 'Islândia',
  'Malta': 'Malta',
  'Cyprus': 'Chipre',
  'Luxembourg': 'Luxemburgo',
  'Monaco': 'Mônaco',
  'Liechtenstein': 'Liechtenstein',
  'San Marino': 'San Marino',
  'Vatican': 'Vaticano',
  'Andorra': 'Andorra',

  // Ásia
  'Azerbaijan': 'Azerbaijão',
  'China': 'China',
  'Japan': 'Japão',
  'South Korea': 'Coreia do Sul',
  'North Korea': 'Coreia do Norte',
  'India': 'Índia',
  'Pakistan': 'Paquistão',
  'Bangladesh': 'Bangladesh',
  'Sri Lanka': 'Sri Lanka',
  'Nepal': 'Nepal',
  'Bhutan': 'Butão',
  'Maldives': 'Maldivas',
  'Afghanistan': 'Afeganistão',
  'Iran': 'Irã',
  'Iraq': 'Iraque',
  'Turkey': 'Turquia',
  'Syria': 'Síria',
  'Lebanon': 'Líbano',
  'Jordan': 'Jordânia',
  'Israel': 'Israel',
  'Palestine': 'Palestina',
  'Saudi Arabia': 'Arábia Saudita',
  'Yemen': 'Iêmen',
  'Oman': 'Omã',
  'United Arab Emirates': 'Emirados Árabes Unidos',
  'Qatar': 'Catar',
  'Bahrain': 'Bahrein',
  'Kuwait': 'Kuwait',
  'Kazakhstan': 'Cazaquistão',
  'Uzbekistan': 'Uzbequistão',
  'Turkmenistan': 'Turcomenistão',
  'Kyrgyzstan': 'Quirguistão',
  'Tajikistan': 'Tadjiquistão',
  'Mongolia': 'Mongólia',
  'Myanmar': 'Mianmar',
  'Thailand': 'Tailândia',
  'Vietnam': 'Vietnã',
  'Laos': 'Laos',
  'Cambodia': 'Camboja',
  'Malaysia': 'Malásia',
  'Singapore': 'Singapura',
  'Indonesia': 'Indonésia',
  'Philippines': 'Filipinas',
  'Brunei': 'Brunei',
  'East Timor': 'Timor-Leste',
  'Kosovo': 'Kosovo',

  // Oceania
  'Australia': 'Austrália',
  'New Zealand': 'Nova Zelândia',
  'Papua New Guinea': 'Papua Nova Guiné',
  'Fiji': 'Fiji',
  'Solomon Islands': 'Ilhas Salomão',
  'Vanuatu': 'Vanuatu',
  'Samoa': 'Samoa',
  'Tonga': 'Tonga',
  'Kiribati': 'Kiribati',
  'Tuvalu': 'Tuvalu',
  'Nauru': 'Nauru',
  'Palau': 'Palau',
  'Marshall Islands': 'Ilhas Marshall',
  'Micronesia': 'Micronésia',

  // África
  'South Africa': 'África do Sul',
  'Egypt': 'Egito',
  'Nigeria': 'Nigéria',
  'Kenya': 'Quênia',
  'Morocco': 'Marrocos',
  'Algeria': 'Argélia',
  'Tunisia': 'Tunísia',
  'Libya': 'Líbia',
  'Sudan': 'Sudão',
  'South Sudan': 'Sudão do Sul',
  'Ethiopia': 'Etiópia',
  'Eritrea': 'Eritreia',
  'Djibouti': 'Djibuti',
  'Somalia': 'Somália',
  'Uganda': 'Uganda',
  'Tanzania': 'Tanzânia',
  'Rwanda': 'Ruanda',
  'Burundi': 'Burundi',
  'Democratic Republic of the Congo': 'República Democrática do Congo',
  'Republic of the Congo': 'República do Congo',
  'Central African Republic': 'República Centro-Africana',
  'Chad': 'Chade',
  'Cameroon': 'Camarões',
  'Equatorial Guinea': 'Guiné Equatorial',
  'Gabon': 'Gabão',
  'São Tomé and Príncipe': 'São Tomé e Príncipe',
  'Ghana': 'Gana',
  'Togo': 'Togo',
  'Benin': 'Benin',
  'Niger': 'Níger',
  'Burkina Faso': 'Burkina Faso',
  'Mali': 'Mali',
  'Senegal': 'Senegal',
  'Mauritania': 'Mauritânia',
  'Guinea': 'Guiné',
  'Guinea-Bissau': 'Guiné-Bissau',
  'Sierra Leone': 'Serra Leoa',
  'Liberia': 'Libéria',
  'Côte d\'Ivoire': 'Costa do Marfim',
  'Cape Verde': 'Cabo Verde',
  'Gambia': 'Gâmbia',
  'Botswana': 'Botsuana',
  'Namibia': 'Namíbia',
  'Zambia': 'Zâmbia',
  'Zimbabwe': 'Zimbábue',
  'Mozambique': 'Moçambique',
  'Madagascar': 'Madagascar',
  'Mauritius': 'Maurício',
  'Comoros': 'Comores',
  'Seychelles': 'Seicheles',
  'Angola': 'Angola',
  'Lesotho': 'Lesoto',
  'Eswatini': 'Essuatíni',
  'Malawi': 'Malauí'
};

const WorldMap: React.FC<WorldMapProps> = ({ onCountryClick, itemsByCountry, mapType }) => {
  const [hoveredCountry, setHoveredCountry] = useState<{ id: string; name: string } | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [highlightedCountries, setHighlightedCountries] = useState<string[]>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Cores de gradiente baseadas no tipo de mapa - usando paleta da tela de login
  const gradientColors = {
    filmes: "from-slate-50 to-blue-100",
    musicas: "from-slate-50 to-green-100",
    livros: "from-slate-50 to-purple-100"
  };

  // Função para traduzir nome do país
  const translateCountryName = (englishName: string): string => {
    return countryTranslations[englishName] || englishName;
  };

  // Função para remover acentos
  const removeAccents = (str: string): string => {
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  };

  // Função para buscar países
  const handleSearch = (value: string) => {
    setSearchTerm(value);
    if (value.trim() === '') {
      setHighlightedCountries([]);
      return;
    }

    const searchTerm = removeAccents(value.toLowerCase());
    
    const matches = Object.entries(countryTranslations)
      .filter(([_, portugueseName]) => 
        removeAccents(portugueseName.toLowerCase()).includes(searchTerm)
      )
      .map(([englishName]) => englishName);
    
    setHighlightedCountries(matches);
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    setMousePosition({ x: event.clientX, y: event.clientY });
  };

  console.log('WorldMap received itemsByCountry:', itemsByCountry);

  return (
    <div className={`w-full bg-gradient-to-b ${gradientColors[mapType]} rounded-lg overflow-hidden shadow-inner relative`} onMouseMove={handleMouseMove}>
      {/* Barra de busca */}
      <div className="p-4 bg-white/80 backdrop-blur-sm">
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
          <Input
            type="text"
            placeholder="Buscar país..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10 border-2 border-gray-200 focus:border-blue-500"
          />
        </div>
        {searchTerm && highlightedCountries.length > 0 && (
          <div className="mt-2 text-center text-sm text-gray-600">
            {highlightedCountries.length} país(es) encontrado(s)
          </div>
        )}
      </div>

      <div className="h-[500px] md:h-[650px] lg:h-[750px] overflow-hidden">
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{
            scale: 140,
          }}
          width={900}
          height={800}
          style={{
            width: "100%",
            height: "100%"
          }}
        >
          <ZoomableGroup>
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  // Obtenha o ID do país e o nome
                  const countryId = geo.id || geo.rsmKey;
                  const englishName = geo.properties.NAME || geo.properties.name;
                  const portugueseName = translateCountryName(englishName);
                  
                  // Verificação melhorada para cores do mapa
                  const possibleCodes = [
                    countryId,
                    geo.properties.ISO_A2?.toLowerCase(),
                    geo.properties.ISO_A2?.toUpperCase(),
                    geo.properties.ISO_A3?.toLowerCase(),
                    geo.properties.ISO_A3?.toUpperCase(),
                    geo.properties.ADM0_A3?.toLowerCase(),
                    geo.properties.ADM0_A3?.toUpperCase(),
                    // Adicionar também busca por nome do país
                    englishName?.toLowerCase().replace(/\s+/g, ''),
                    portugueseName?.toLowerCase().replace(/\s+/g, '')
                  ].filter(Boolean);

                  let itemColor = null;
                  for (const code of possibleCodes) {
                    if (code && itemsByCountry[code]) {
                      itemColor = itemsByCountry[code];
                      break;
                    }
                  }

                  const hasItem = !!itemColor;
                  const isHovered = hoveredCountry?.id === countryId;
                  const isHighlighted = highlightedCountries.includes(englishName);

                  console.log('Checking country:', {
                    englishName,
                    portugueseName,
                    possibleCodes,
                    itemColor,
                    hasItem
                  });

                  return (
                    <Geography
                      key={countryId}
                      geography={geo}
                      onClick={() => onCountryClick(countryId, portugueseName)}
                      onMouseEnter={() => setHoveredCountry({ id: countryId, name: portugueseName })}
                      onMouseLeave={() => setHoveredCountry(null)}
                      style={{
                        default: {
                          fill: hasItem ? itemColor : isHighlighted ? '#3b82f6 ' : '#e2e8f0',
                          stroke: isHighlighted ? '#1d4ed8' : '#64748b',
                          strokeWidth: isHighlighted ? 1.5 : 0.5,
                          outline: 'none',
                          transition: 'all 0.3s ease',
                        },
                        hover: {
                          fill: hasItem ? itemColor : isHighlighted ? '#1d4ed8' : '#cbd5e1',
                          stroke: '#1e293b',
                          strokeWidth: 1,
                          outline: 'none',
                          cursor: 'pointer',
                          filter: 'brightness(1.1)',
                        },
                        pressed: {
                          fill: hasItem ? itemColor : '#94a3b8',
                          stroke: '#1e293b',
                          strokeWidth: 1,
                          outline: 'none',
                        },
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
      </div>
      
      {/* Dica de ferramenta com o nome do país */}
      {hoveredCountry && (
        <div 
          className="fixed z-50 bg-slate-800 text-white px-3 py-2 rounded-lg shadow-lg text-sm pointer-events-none"
          style={{
            left: mousePosition.x + 10,
            top: mousePosition.y - 40,
          }}
        >
          <div className="font-semibold">{hoveredCountry.name}</div>
          <div className="text-xs text-gray-300">
            {mapType === 'filmes' && 'Clique para adicionar um filme'}
            {mapType === 'musicas' && 'Clique para adicionar uma música'}
            {mapType === 'livros' && 'Clique para adicionar um livro'}
          </div>
        </div>
      )}
    </div>
  );
};

export default WorldMap;
