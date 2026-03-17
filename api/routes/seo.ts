import { Router } from 'express';
import { generateXMLSitemap, generateRobotsTxt } from '../../src/utils/generatePages';

const router = Router();

// Serve sitemap.xml
router.get('/sitemap.xml', (req, res) => {
  try {
    const sitemap = generateXMLSitemap();
    res.header('Content-Type', 'application/xml');
    res.send(sitemap);
  } catch (error) {
    console.error('Error generating sitemap:', error);
    res.status(500).send('Error generating sitemap');
  }
});

// Serve robots.txt
router.get('/robots.txt', (req, res) => {
  try {
    const robots = generateRobotsTxt();
    res.header('Content-Type', 'text/plain');
    res.send(robots);
  } catch (error) {
    console.error('Error generating robots.txt:', error);
    res.status(500).send('Error generating robots.txt');
  }
});

export default router;