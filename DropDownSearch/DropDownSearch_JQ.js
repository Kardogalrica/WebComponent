class DropDownSearchRG extends HTMLElement {
	
	static get observedAttributes() {
		return ["data-load"];
	}
	
	static css = `
	.lista-options {
		display:none;
	}
	.is-activo {
		display:block;
	}
	.inativo {
		display:none;
	}
	
	.dropdownsearch {
		width:100%;
		border: 1px solid #A7A9AC;
		font-size: 14px;
		height: 48px;
		margin-top:8px;
		background-color:#ffffff;
		color:#444444;
		border-radius:4px;
		padding:0 16px;
	}
	
	.lista-options {
		position:absolute;
		border: 1px solid #A7A9AC;
		border-radius:4px;
		z-index:1;
		left:0;
		font-size: 14px;
		background-color:#ffffff;
		color:#444444;
		max-height:200px;
		overflow:auto;
	}
	.selected {
		width:100%;
		height:100%;
		padding-top:10px;
		display:flex;
	}
	
	.selected div {
		width:8px;
		height:20px;
		margin-left:auto;
	}
	
	.lista-options div:nth-child(2) div {
		height:24px;
		width:auto;
		padding-left:8px;
	}
	
	.lista-options div:nth-child(2) div:hover {
		background:#EFEFEF;
	}
	
	.lista-options div:nth-child(1) input {
		height:33px;
		width:92.9%;
		margin-bottom:8px;
		font-size: 14px;
		background-color:#ffffff;
		color:#444444;
		border-radius:4px;
		border: 1px solid #A7A9AC;
		border-radius:4px;
		padding-left:24px;
		padding-right:0px;
		border-left-width:0px;
		border-right-width:0px;
		border-top-color: #ffffff;
	}
	
	.enable .dropdownsearch {
		background:#EFEFEF;
	}
	
	.enable .selected {
		pointer-events:none;
	}
	svg {
		width:13px;
		height:13px;
		position:absolute;
		left:4px;
		top:12px;
	}
	
	.dropdownsearch.is-activo {
		border-color:#0091DA;
	}
	
	.is-activo .selected div {
		color:#0091DA;
		transform: rotate(-90deg);
		
	}
	
	`
	
	constructor() {
		super()
		
		this.attachShadow({mode:'open'})
		
		const style = document.createElement('style')
		style.innerHTML = DropDownSearchRG.css;
		const fill = document.createElement('div');
		fill.classList.add('container');
		
		fill.setAttribute('data-container','');
		this.shadowRoot.append(style, fill);
		
		this.renderDropDownSearch(fill);
		
		
	}
	renderDropDownSearch(container) {
		
		this.enableDropDownSearch(container);
		this.validoDropDownSearch(container);
		
		let options = this.shadowRoot.querySelectorAll('option');
		let selected = this.dataset.valor || '';
		
		let labelSelected = this.obtenValorSeleciondo() || '(Selecione)'
		
		
		let divSelected = `<div data-selected="`+selected+`" class="selected">`+labelSelected+`<div>&#10095;</div></div>`
		let divOption = `<div data-listaoptions class="lista-options">
						<div>
						<svg width="64px" height="64px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M15.7955 15.8111L21 21M18 10.5C18 14.6421 14.6421 18 10.5 18C6.35786 18 3 14.6421 3 10.5C3 6.35786 6.35786 3 10.5 3C14.6421 3 18 6.35786 18 10.5Z" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
						<input class="input-search" placeholder="Pesquisar..." data-input type="text">
						</div>
						<div>`
						+this.obtenLista()+
						
						`</div>
						</div>`;
		
		container.innerHTML =`<div class="dropdownsearch">`+divSelected+divOption+`</div>`
		
		let tamanhoDropDown = this.shadowRoot.querySelector('.dropdownsearch').clientWidth;
		this.shadowRoot.querySelector('.lista-options').style.width = tamanhoDropDown +'px';
		
		this.eventoClickDropDown();
		
		this.eventoDropDownsearch();
		
		this.eventoPesquisa();
		
		this.automaticValidation();
	}
	
	obtenValorSeleciondo() {
		let options = this.querySelectorAll('option');
		let selected = this.dataset.valor || '';
		
		for (let current of options) {
			if(current.value == selected) {
				
				return current.innerHTML 
			} 
		}
	}
	
	obtenLista() {
		let options = this.querySelectorAll('option');
		
		let listaOptions = '';
		
		for (let current of options) {
			listaOptions += `<div data-option="`+current.value+`" class="option">`+current.innerHTML+`</div>`
		}
		
		return listaOptions
	}
	
	eventoClickDropDown() {
		window.addEventListener('click', (e)=> {
			if(e.target != this) {
				this.shadowRoot.querySelector('[data-listaoptions]').classList.remove('is-activo');
				this.shadowRoot.querySelector('.dropdownsearch').classList.remove('is-activo');
			} 
		})
			
		this.shadowRoot.querySelector('[data-selected]').addEventListener('click', ()=> {
			this.shadowRoot.querySelector('[data-listaoptions]').classList.toggle('is-activo');
			this.shadowRoot.querySelector('.dropdownsearch').classList.toggle('is-activo');
		})
		
		
	}
	
	eventoDropDownsearch() {
		
		let listaOptions = this.shadowRoot.querySelectorAll('[data-option]');
		
		for (let current of listaOptions) {
			current.addEventListener('click', ()=> {
				let selected = this.shadowRoot.querySelector('[data-selected]');
				selected.innerHTML = current.innerHTML + `<div>&#10095;</div>`;
				selected.dataset.selected = current.dataset.option;
				this.dataset.valor = current.dataset.option;
			})
		}
		
	}
	
	eventoPesquisa() {
		let inputPesquisa = this.shadowRoot.querySelector('[data-input]');
		let listaOptions = this.shadowRoot.querySelectorAll('[data-option]');
		
		
		inputPesquisa.addEventListener('input', ()=> {
			let valorPesquisa = inputPesquisa.value.toUpperCase();
			
			for(let current of listaOptions) {
				let label = current.innerHTML.toUpperCase();
				
				if(label.indexOf(valorPesquisa) > -1) {
					current.classList.remove('inativo');
				} else {
					current.classList.add('inativo');
				}
			}
			
		});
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
	
	enableDropDownSearch(container) {
		if(this.dataset.enable == undefined || this.dataset.enable != 'True') {
			
		} else {
			container.classList.add('enable');
		}
	}
	
	validoDropDownSearch(pai) {
		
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
		return this.dataset.valor || '';
	}
	
	get dataType() {
		return 'number'
	}
	
	attributeChangedCallback(name) {
		
		let conteinerinput = this.shadowRoot.querySelector('[data-container]');
		this.renderDropDownSearch(conteinerinput);
		this.removeAttribute('data-load');
	}
}

customElements.define('rg-dropdownsearch', DropDownSearchRG)

function restValidForm(idForm) {
	document.querySelector('#'+idForm).setAttribute('data-valid','True');
}

function verificaForm(idForm) {
	return document.querySelector('#'+idForm).dataset.valid
}

function actualizaInput(idInput) {
	document.querySelector('#'+idInput).setAttribute('data-load','');
}

function enableInput(idInput,valor) {
	document.querySelector('#'+idInput).setAttribute('data-enable',valor);
	actualizaInput(idInput);
}

function valorInput(idInput,valor) {
	document.querySelector('#'+idInput).setAttribute('data-valor',valor);
	actualizaInput(idInput);
}

function validInput(idInput,valid) {
	document.querySelector('#'+idInput).setAttribute('data-valid',valid);
	actualizaInput(idInput);
}

function actualizaDataDropDownSearch(idInput,data) {
	document.querySelector('#'+idInput).innerHTML = '';
	let htmldata = '';
	for(let current of data) {
		htmldata += `<option value="`+current.value+`">`+current.label+`</option>`
	}
	document.querySelector('#'+idInput).innerHTML = htmldata;
	actualizaInput(idInput);
}





/*
DECUMNENTACAO:

DATA-SETs UTULIZADOS:

1.valor (valor selecionado)
2.classes (classes a serem adicionadas dentro do conteudo gerado)
3.valid (se for 'False' apresentará uma border vermelha e adicionará um data-valid="False" ao form associado)
4.enable (se for 'True' bloqueia a ação dos radiobuttons)
5.form (id do form associado)
6.load (se for adicionado ao input obrigará ele a actualizar)

conteudo adicido no seu interior:
exemplo:

'
<option value="volvo">Volvo Teste</option>
<option value="saab">Saab</option>
<option value="mercedes">Mercedes</option>
<option value="audi">Audi</option>
'

FUNÇÕES:
1.dataValor() (devolverá o valor adicionado)
2.restValidForm(idForm) (obriga que o data-valid do form seja 'True')
3.verificaForm(idForm) (devolve o valor do data-valid do form);
4.actualizaInput(idInput) (obriga o objecto a renderizar novamente);
5.enableInput(idInput,valor) (mete o objecto em read-only ou não);
6.valorInput(idInput,valor) (actualiza o valor selecionado do objecto);
7.validInput(idInput,valid) (torma o objecto valido ou não);
8.actualizaDataDropDownSearch(idInput,data) (actualiza a data da dropdown cuja a 
												data é um array com a estrutura 
												{value:'xpto',label:'xpto'});
*/

const datadrop = [	{value:'volvo',label:'Volvo Teste'},
					{value:'saab',label:'Saab'},
					{value:'mercedes',label:'Mercedes'},
					{value:'audi',label:'Audi'},
					{value:'volvo',label:'Volvo'},
					{value:'volvo',label:'Volvo Teste'},
					{value:'saab',label:'Saab'},
					{value:'mercedes',label:'Mercedes'},
					{value:'audi',label:'Audi'},
					{value:'volvo',label:'Volvo'},
					];


/*actualizaDataDropDownSearch('dropdowsearch_1',datadrop)*/