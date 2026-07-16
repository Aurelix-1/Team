import './Products.css';

const portfolioData = [
  {
    id: 1,
    title: 'Free Bird',
    subtitle: 'Lynyrd Skynyrd',
    imageUrl: '/47bdbfe5b8d0e4f6a0dbd3e1cedb3cd7bdb88f23.jpg',
  },
  {
    id: 2,
    title: 'Purple Haze',
    subtitle: 'Jimi Hendrix',
    imageUrl: '/377b6eb61994520b4f3ffb7d006ca39069e2b096.jpg',
  },
  {
    id: 3,
    title: 'You Really Got Me',
    subtitle: 'The Kinks',
    imageUrl: '/1c181206a78d4afdb16e1247c6b02fe1bb25fd2d.jpg',
  },
  {
    id: 4,
    title: 'American Girl',
    subtitle: 'Tom Petty',
    imageUrl: '/67a1be056116f9ca60b7f6eb2cf64d2532ac4925.jpg',
  },
  {
    id: 5,
    title: 'Whole Lotta Love',
    subtitle: 'Led Zeppelin',
    imageUrl: '/9d5a1ba2e4ffb3716eae40c4439712307a60047b.jpg',
  },
  {
    id: 6,
    title: 'Under Pressure',
    subtitle: 'Queen',
    imageUrl: '/f9b2767a595b1f70eba9ec25dfbd7ac52dbaf28b.jpg',
  },
];

const Products = () => {
  return (
    <section className="portfolio-section">
      <h2 className="portfolio-title">My latest work</h2>
      
      <div className="portfolio-grid">
        {portfolioData.map((item) => (
          <div key={item.id} className="portfolio-card">
            <div className="portfolio-image-wrapper">
              <img src={item.imageUrl} alt={item.title} className="portfolio-img" />
            </div>
            <h3 className="portfolio-card-title">{item.title}</h3>
            <p className="portfolio-card-subtitle">{item.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
