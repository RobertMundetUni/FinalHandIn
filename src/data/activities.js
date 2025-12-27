import corkRouteImg from '../assets/images/ruta-suro.jpg';
import artParkImg from '../assets/images/parc-art.jpg';
import corkFairImg from '../assets/images/fira-tap.jpg';
import stMartinsChurchImg from '../assets/images/esglesia.jpg';
import littleTrainImg from '../assets/images/tren-petit.jpg';

export const activities = [
    {
        id: 1,
        title: "Cork Route",
        description: "Discover the history of the cork industry of Cassà de la Selva through a tour of the most emblematic buildings.",
        image: corkRouteImg,
        price: 0,
        duration: "2h"
    },
    {
        id: 2,
        title: "Art Park",
        description: "An open-air museum where art and nature merge. Enjoy contemporary sculptures in a unique setting.",
        image: artParkImg,
        price: 5,
        duration: "1.5h"
    },
    {
        id: 3,
        title: "Cork Fair",
        description: "The annual fair dedicated to the world of cork and stoppers. Activities, demonstrations, and gastronomy.",
        image: corkFairImg,
        price: 10,
        duration: "All day"
    },
    {
        id: 4,
        title: "St. Martin's Church",
        description: "Visit the Gothic church with Renaissance elements, one of the symbols of the town.",
        image: stMartinsChurchImg,
        price: 0,
        duration: "30min"
    },
    {
        id: 5,
        title: "Little Train",
        description: "Travel the Carrilet greenway connecting Girona with Sant Feliu de Guíxols, passing through Cassà.",
        image: littleTrainImg,
        price: 0,
        duration: "Variable"
    }
];
