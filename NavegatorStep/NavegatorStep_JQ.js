class navegatorStepRG extends HTMLElement {
	
	static get observedAttributes() {
		return ["data-load"];
	}
	
	static css = `
	ul {
	overflow:hidden;
	counter-reset:step;
	}

	ul li {
		list-style-type:none;
		width:15%;
		float:left;
		position:relative;
		text-align:center;
	}

	ul li:before {
		content:counter(step);
		counter-increment:step;
		width:48px;
		line-height:48px;
		display:flex;
		justify-content:center;
		align-items:center;
		border-radius:50%;
		border: 1px solid #A7A9AC;
		margin:0 auto 5px auto;
	}

	ul li:after {
		content:'';
		width:calc(100% - 48px);
		height:2px;
		background-color:#A7A9AC;
		position:absolute;
		left:63%;
		top:31%;
		z-index:-1;
	}

	ul li:last-child:after {
		display:none;
	}


	ul li.is-current {
		color:#0091DA;
		font-weight:bold;
	}

	ul li.is-current:before {
		background-color:#0091DA;
		color:white;
	}

	ul li.is-activo {
		color:#0091DA;
	}

	ul li.is-activo:before {
		border:1px solid #0091DA;
	}

	ul li.is-activo:after {
		background-color:#0091DA;
	}	
	`
	
	constructor() {
		super()
		
		this.attachShadow({mode:'open'})
		
		const style = document.createElement('style')
		style.innerHTML = navegatorStepRG.css;
		const fill = document.createElement('div');
		fill.classList.add('container');
		this.adicionaClass(fill);
		
		fill.setAttribute('data-container','');
		this.shadowRoot.append(style, fill);
		
		this.renderNavegator(fill);
		
	}
	renderNavegator(container) {
		container.innerHTML = '<div class="header-step">'+this.innerHTML + '</div>';
		
		this.progressBarCurrent();
		
	}
	
	adicionaClass(container) {
		
		if( this.dataset.classes === undefined) {
			
		} else {
			let classes = this.dataset.classes.trim().split(' ') || '';
			
			
			
			if(classes === '') {
				
			} else {
				for (let current of classes ) {
				container.classList.add(current);  
				}
			}
		}
		
	}

	progressBarCurrent() {
		
		let step = this.dataset.step ||  0;
		
		let progressBarSteps = this.shadowRoot.querySelectorAll('li');
		
		let classCurrent = 'is-current';
		
		if(this.shadowRoot.querySelector('li.'+classCurrent) == undefined) {
		} else {
			this.shadowRoot.querySelector('li.'+classCurrent).classList.remove(classCurrent);
		}
		
		progressBarSteps[step].classList.add(classCurrent);
		
		this.progressBarActivo();
	}

	progressBarActivo() {
		
		let step = this.dataset.step || 0;
		
		let progressBarSteps = this.shadowRoot.querySelectorAll('li');
		
		let classActiva = 'is-activo'

		let classCurrent = 'is-current';
		
		let liActivoLenght = this.shadowRoot.querySelectorAll('li.'+classActiva).length;

			for (let i = 0; i < liActivoLenght; i++) {
			progressBarSteps[i].classList.remove(classActiva);
					}
			
			for (let i = 0 ; i < step ; i ++) {
				progressBarSteps[i].classList.add(classActiva);
			}
		
	}

	
	get dataValor() {
		return this.dataset.step || '';
	}
	
	attributeChangedCallback(name) {
		this.removeAttribute('data-load');
		this.progressBarCurrent();
		this.progressBarActivo();
	}
}

customElements.define('rg-navstep', navegatorStepRG)

function ActualizaNavSep(id,step) {
	
	let navStep = document.querySelector('#'+id);
	
	navStep.dataset.step = +step;
	navStep.setAttribute('data-load','');
	
	console.log('ola');
	
}