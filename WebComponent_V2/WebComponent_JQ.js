class StarRater extends HTMLElement {
	
	//observa atributos que são alterados
	static get observedAttributes() {
		return ["data-load"];
	}
	
	constructor() {
		super()
		this.build()

	}
	
	build() {
		const shadow = this.attachShadow({mode:'open'})
		shadow.appendChild(this.styles())
		
		const rater = this.createRater()
		this.stars = this.createStars()
		
		this.stars.forEach(star => rater.appendChild(star))
		
		this.resetRating()
		
		shadow.appendChild(rater)
	}
	
	createRater() {
		const rater = document.createElement('div')
		rater.classList.add('circule-rater')
		rater.addEventListener('mouseout', this.resetRating.bind(this))
		return rater
	}
	
	createStars() {
		const createStar = (_, id) => {
			const star = document.createElement('span')
			star.classList.add('circule')
			star.setAttribute('data-value', Number(id)+1)
			star.innerHTML = Number(id)+1;
			
			star.addEventListener('click', this.setRating.bind(this))
			
			star.addEventListener('mouseover', this.ratingHover.bind(this))
			
			return star
		}
		
		this.automaticValidation();
		
		return Array.from({length: this.obtemValorRepetica()}, createStar)
	}
	
	resetRating() {
		this.currentRatingValue = this.getAttribute('data-valor')||0
		this.hightLightRAting()
	}
	
	obtemValorRepetica() {
		
		const rep = this.getAttribute('data-rep')
		
		if(isNaN(rep)) {
			return 0;
		}
		
		if(rep == 0 ) {
			return 5;
		}
		//console.log(Number(rep))
		return Number(rep);
	}
	
	setRating(event) {
		this.setAttribute('data-valor', event.currentTarget.getAttribute('data-value'))
	}
	
	ratingHover(event) {
		this.currentRatingValue = event.currentTarget.getAttribute('data-value')
		//console.log(this.currentRatingValue)
		this.hightLightRAting()
	}
	
	hightLightRAting() {
		this.stars.forEach(star => {
			if( Number(star.getAttribute('data-value')) <= Number(this.currentRatingValue)){
				star.classList.add('active')
			} else {
				star.classList.remove('active')
			}
				
		})
	}
	
	notificaForm() {
		
		let valido = this.dataset.valid || '';
		let valor = this.dataset.valor || '';
		let form = this.dataset.form;
		let menssage = this.dataset.idmessage || '';
		
		
		if(this.hasAttribute('data-valid') && valido == '') {
			
			if(this.hasAttribute('required') && valor == '') {
				if( document.querySelector('#'+form) == undefined) {
				
				} else {
					document.querySelector('#'+form).setAttribute('novalidate','');
				}
				
				if(menssage != '') {
					document.querySelector('#'+menssage).classList.add('not-valid');
				}
			}
		} else { 

			if (valido == 'False') {
				
				if( document.querySelector('#'+form) == undefined) {
					
				} else {
					document.querySelector('#'+form).setAttribute('novalidate','');
				}
				
					if( menssage != '') {
						document.querySelector('#'+menssage).classList.add('not-valid');
					}
					
			} else {
				if( menssage != '') {
						document.querySelector('#'+menssage).classList.remove('not-valid');
					}
			}
		}
		
	}
	
	automaticValidation() {
		let Bntauto = document.querySelector('[data-submite]')
			if(this.hasAttribute('automaticValidation')) {
				document.addEventListener('click', (e)=> { 
					if(e.target == Bntauto) {
						let valido = this.dataset.valid || '';
						let valor = this.dataset.valor || '';
						let form = this.dataset.form;
						let menssage = this.dataset.idmessage || '';
						
						if(this.hasAttribute('required') && valor == '') {
							if( document.querySelector('#'+form) == undefined) {
							
							} else {
								document.querySelector('#'+form).setAttribute('novalidate','');
							}
							
							if(menssage != '') {
								document.querySelector('#'+menssage).classList.add('not-valid');
							}
						}
					}
					
				})
			}
	}
	
	get dataValor() {
		const value = this.getAttribute('data-valor');
				
		return Number(value);
	}
	
	get dataType() {
		return 'number'
	}
	
	// apanha atributo alterado
	attributeChangedCallback(name) {
		//console.log(name);
		this.removeAttribute('data-load');
		this.resetRating()
		
		this.hightLightRAting()
		
		this.notificaForm();
		
	}
	
	styles() {
		const style = document.createElement('style')
		style.textContent = `
							.circule-rater {
								width:100%;display:flex;gap:10px;
								}
								
							.circule {
								font-size:14px;
								text-align:center;
								background:#DCDCDC;
								cursor:pointer;
								width:48px;
								height:48px;
								border-radius: 50%;
								display:flex;
								justify-content:center;
								align-items:center;
								} 
								
							.circule.active {
								background:#0091DA;
								}`
		
		return style
	}
}

customElements.define('circule-rater',StarRater)

console.log(document.querySelector('#Rating_1').rating);
console.log(document.querySelector('#Rating_2').rating);