import { inject } from '@vercel/analytics';
import { embedGraphicWalker } from './vanilla';
import './main.css';

if (!import.meta.env.DEV) {
    inject();
}

const testData = [
    { name: 'Alice', age: 25, score: 95.5, city: 'Beijing', date: '2024-01-01' },
    { name: 'Bob', age: 30, score: 88.5, city: 'Shanghai', date: '2024-01-02' },
    { name: 'Charlie', age: 22, score: 92.0, city: 'Beijing', date: '2024-01-03' },
    { name: 'David', age: 35, score: 78.5, city: 'Shanghai', date: '2024-01-04' },
    { name: 'Emma', age: 28, score: 91.0, city: 'Beijing', date: '2024-01-05' },
    { name: 'Frank', age: 27, score: 85.5, city: 'Shanghai', date: '2024-01-06' },
    { name: 'Grace', age: 32, score: 89.0, city: 'Beijing', date: '2024-01-07' },
    { name: 'Henry', age: 24, score: 94.5, city: 'Shanghai', date: '2024-01-08' },
];

const testFields = [
    { fid: 'name', name: 'Name', semanticType: 'nominal' as const, analyticType: 'dimension' as const },
    { fid: 'age', name: 'Age', semanticType: 'quantitative' as const, analyticType: 'measure' as const },
    { fid: 'score', name: 'Score', semanticType: 'quantitative' as const, analyticType: 'measure' as const },
    { fid: 'city', name: 'City', semanticType: 'nominal' as const, analyticType: 'dimension' as const },
    { fid: 'date', name: 'Date', semanticType: 'temporal' as const, analyticType: 'dimension' as const },
];

embedGraphicWalker(document.getElementById('root') as HTMLElement, {
    data: testData,
    fields: testFields,
    geoList: [
        { name: 'World Countries', type: 'GeoJSON', url: 'https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json' },
        {
            name: 'World Cities',
            type: 'GeoJSON',
            url: 'https://raw.githubusercontent.com/drei01/geojson-world-cities/f2a988af4bc15463df55586afbbffbd3068b7218/cities.geojson',
        },
    ],
    style: {
        flex: 1,
        minHeight: 0
    }
});
