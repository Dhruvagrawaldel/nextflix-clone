<?php
/**
 * Video Player Embed Helper
 */
class VideoPlayerEmbed {
    private $baseUrl;
    
    public function __construct() {
        $this->baseUrl = 'https://nxsha.screenscape.me/embed';
    }
    
    /**
     * Generate embed HTML for a movie
     * @param string $tmdbId  TMDB movie ID
     * @param string $language  Optional language code (e.g. 'eng', 'hindi')
     * @param string $width  Optional width (default '100%')
     * @param string $height  Optional height (default '500px')
     */
    public function embedMovie($tmdbId, $language = '', $width = '100%', $height = '500px') {
        $embedUrl = $this->baseUrl . '?tmdb=' . urlencode($tmdbId) . '&type=movie';
        if ($language) $embedUrl .= '&lan=' . urlencode($language);
        return $this->generateIframe($embedUrl, $width, $height);
    }
    
    /**
     * Generate embed HTML for a TV series episode
     * @param string $tmdbId  TMDB show ID
     * @param int $season  Season number
     * @param int $episode  Episode number
     * @param string $language  Optional language code (e.g. 'eng', 'hindi')
     * @param string $width  Optional width (default '100%')
     * @param string $height  Optional height (default '500px')
     */
    public function embedTVEpisode($tmdbId, $season, $episode, $language = '', $width = '100%', $height = '500px') {
        $embedUrl = $this->baseUrl . '?tmdb=' . urlencode($tmdbId) 
                  . '&type=tv&s=' . intval($season) 
                  . '&e=' . intval($episode);
        if ($language) $embedUrl .= '&lan=' . urlencode($language);
        return $this->generateIframe($embedUrl, $width, $height);
    }
    
    /**
     * Generate iframe HTML
     */
    private function generateIframe($url, $width, $height) {
        return sprintf(
            '<iframe src="%s" width="%s" height="%s" frameborder="0" allowfullscreen allow="autoplay; fullscreen; picture-in-picture" style="border-radius: 12px;"></iframe>',
            htmlspecialchars($url),
            htmlspecialchars($width),
            htmlspecialchars($height)
        );
    }
}

// Usage Example (Uncomment to test in CLI/web server)
// $player = new VideoPlayerEmbed();
// echo $player->embedMovie('597', 'eng');
// echo $player->embedTVEpisode('1396', 1, 1, 'hindi');
?>
