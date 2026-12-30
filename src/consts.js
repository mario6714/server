const DEFAULT_SOURCE = ['kugou', 'bodian', 'migu', 'ytdlp'];
const PROVIDERS = {
	qq: require('./provider/qq'),
	kugou: require('./provider/kugou'),
	kuwo: require('./provider/kuwo'),
	bodian: require('./provider/bodian'),
	migu: require('./provider/migu'),
	joox: require('./provider/joox'),
	youtube: require('./provider/youtube'),
	youtubedl: require('./provider/youtube-dl'),
	ytdlp: require('./provider/yt-dlp'),
	bilibili: require('./provider/bilibili'),
	bilivideo: require('./provider/bilivideo'),
	pyncmd: require('./provider/pyncmd'),
	joox_unm: require('./provider/joox_unm'),
	migu_unm: require('./provider/migu_unm'),
	tencent: require('./provider/tencent'),
	tidal: require('./provider/tidal'),
	ximalaya: require('./provider/ximalaya'),
	qijieya: require('./provider/qijieya'),
};

module.exports = {
	DEFAULT_SOURCE,
	PROVIDERS,
};
