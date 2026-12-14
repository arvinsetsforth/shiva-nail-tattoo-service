/*
	Paradigm Shift by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function($) {

	var	$window = $(window),
		$body = $('body');

	// Breakpoints.
		breakpoints({
			default:   ['1681px',   null       ],
			xlarge:    ['1281px',   '1680px'   ],
			large:     ['981px',    '1280px'   ],
			medium:    ['737px',    '980px'    ],
			small:     ['481px',    '736px'    ],
			xsmall:    ['361px',    '480px'    ],
			xxsmall:   [null,       '360px'    ]
		});

	// Play initial animations on page load.
		$window.on('load', function() {
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			}, 100);
		});

	// Hack: Enable IE workarounds.
		if (browser.name == 'ie')
			$body.addClass('is-ie');

	// Mobile?
		if (browser.mobile)
			$body.addClass('is-mobile');

	// Scrolly.
		$('.scrolly')
			.scrolly({
				offset: 100
			});

	// Polyfill: Object fit.
		if (!browser.canUse('object-fit')) {

			$('.image[data-position]').each(function() {

				var $this = $(this),
					$img = $this.children('img');

				// Apply img as background.
					$this
						.css('background-image', 'url("' + $img.attr('src') + '")')
						.css('background-position', $this.data('position'))
						.css('background-size', 'cover')
						.css('background-repeat', 'no-repeat');

				// Hide img.
					$img
						.css('opacity', '0');

			});

			$('.gallery > a').each(function() {

				var $this = $(this),
					$img = $this.children('img');

				// Apply img as background.
					$this
						.css('background-image', 'url("' + $img.attr('src') + '")')
						.css('background-position', 'center')
						.css('background-size', 'cover')
						.css('background-repeat', 'no-repeat');

				// Hide img.
					$img
						.css('opacity', '0');

			});

		}

	// Gallery.
		$('.gallery')
			.on('click', 'a', function(event) {

				var $a = $(this),
					$gallery = $a.parents('.gallery'),
					$modal = $gallery.children('.modal'),
					$modalImg = $modal.find('img'),
					href = $a.attr('href');

				// Not an image? Bail.
					if (!href.match(/\.(jpg|gif|png|mp4)$/))
						return;

				// Prevent default.
					event.preventDefault();
					event.stopPropagation();

				// Locked? Bail.
					if ($modal[0]._locked)
						return;

				// Lock.
					$modal[0]._locked = true;

				// Set src.
					$modalImg.attr('src', href);

				// Set visible.
					$modal.addClass('visible');

				// Focus.
					$modal.focus();

				// Delay.
					setTimeout(function() {

						// Unlock.
							$modal[0]._locked = false;

					}, 600);

			})
			.on('click', '.modal', function(event) {

				var $modal = $(this),
					$modalImg = $modal.find('img');

				// Locked? Bail.
					if ($modal[0]._locked)
						return;

				// Already hidden? Bail.
					if (!$modal.hasClass('visible'))
						return;

				// Stop propagation.
					event.stopPropagation();

				// Lock.
					$modal[0]._locked = true;

				// Clear visible, loaded.
					$modal
						.removeClass('loaded')

				// Delay.
					setTimeout(function() {

						$modal
							.removeClass('visible')

						setTimeout(function() {

							// Clear src.
								$modalImg.attr('src', '');

							// Unlock.
								$modal[0]._locked = false;

							// Focus.
								$body.focus();

						}, 475);

					}, 125);

			})
			.on('keypress', '.modal', function(event) {

				var $modal = $(this);

				// Escape? Hide modal.
					if (event.keyCode == 27)
						$modal.trigger('click');

			})
			.on('mouseup mousedown mousemove', '.modal', function(event) {

				// Stop propagation.
					event.stopPropagation();

			})
			.prepend('<div class="modal" tabIndex="-1"><div class="inner"><img src="" /></div></div>')
				.find('img')
					.on('load', function(event) {

						var $modalImg = $(this),
							$modal = $modalImg.parents('.modal');

						setTimeout(function() {

							// No longer visible? Bail.
								if (!$modal.hasClass('visible'))
									return;

							// Set loaded.
								$modal.addClass('loaded');

						}, 275);

					});

})(jQuery);




const images = [
	"images/ari-kurniawan-v9agFscJCIE-unsplash(1).jpg",
	"images/image2.jpg"
];

const image1 = document.querySelector('#image1');
const image2 = document.querySelector('#image2');

let showingFirst = true;
let currentIndex = 0;

setInterval(() => {
    currentIndex = (currentIndex + 1) % images.length;

    const nextImage = showingFirst ? image2 : image1;
    const currentImage = showingFirst ? image1 : image2;

    nextImage.src = images[currentIndex];

    nextImage.classList.add("active");
    currentImage.classList.remove("active");

    showingFirst = !showingFirst;

}, 4000);




document.querySelector('#nail-services-show').addEventListener('click',showNailServices)
const tattooServices = document.querySelectorAll('.tattoo-service')
const nailServices = document.querySelectorAll('.nail-service')

function showNailServices(){
	Array.from(tattooServices).forEach((e) => e.classList.add('hidden'))
	Array.from(nailServices).forEach((e) => e.classList.remove('hidden'))

}

document.querySelector('#tattoo-services-show').addEventListener('click',showTattooServices)

function showTattooServices(){
	Array.from(nailServices).forEach((e) => e.classList.add('hidden'))
	Array.from(tattooServices).forEach((e) => e.classList.remove('hidden'))
}




//show-questions-dropdownlist

const generalQuestions = document.querySelector('.general-questions')
const nailsQuestions = document.querySelector('.nails-questions')
const eyebrowTattooQuestions = document.querySelector('.eyebrow-tattoo-questions')


const general = document.querySelector('#general')
const nails = document.querySelector('#nails')
const tattoos = document.querySelector('#tattoo')

general.addEventListener('click',showGeneral)
nails.addEventListener('click',showNails)
tattoos.addEventListener('click', showTattoo)

function showGeneral(){
	generalQuestions.classList.toggle('hidden')
	nailsQuestions.classList.add('hidden')
	eyebrowTattooQuestions.classList.add('hidden')
}

function showNails(){
	nailsQuestions.classList.toggle('hidden')
	generalQuestions.classList.add('hidden')
	eyebrowTattooQuestions.classList.add('hidden')

}

function showTattoo(){
	eyebrowTattooQuestions.classList.toggle('hidden')
	nailsQuestions.classList.add('hidden')
	generalQuestions.classList.add('hidden')
}


const faqQuestions = document.querySelectorAll('#questions li');
const faqAnswers = document.querySelectorAll('.faq-answer');

faqQuestions.forEach((question) => {
	question.addEventListener('click', () => {
		const answer = document.getElementById(question.id.replace('q-', 'a-'));

		faqAnswers.forEach((a) => a.classList.add('hidden'));
		answer.classList.remove('hidden');
	});
});

const comments = document.querySelectorAll('.comment')
const next = document.querySelector('#next-item')
const previous = document.querySelector('#previous-item')


next.addEventListener('click', showNext)

let i = 0;
function showNext(){
	//hide the current comment
	Array.from(comments).forEach((e => e.classList.add('hidden')))
	//update the index
	i++
	// show the next comment
	comments[i % 5].classList.toggle('hidden')
}

previous.addEventListener('click',showPrevious)

function showPrevious(){
	Array.from(comments).forEach((e => e.classList.add('hidden')))
	i--
	console.log(i)
	comments[i % 5].classList.toggle('hidden')
}