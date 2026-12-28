import tailwind from '@tailwindcss/postcss';
import cssnano from 'cssnano';
import defaultPreset from 'cssnano/presets/default';
import autoprefixer from 'autoprefixer';

export default {
	plugins: [
		tailwind(),
		autoprefixer(),
		cssnano({
			preset: defaultPreset,
			options: {
				discardComments: { removeAll: true },
				normalizeString: { preferredQuote: 'single' },
			},
		}),
	],
};
