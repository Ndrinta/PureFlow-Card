class PureFlowCard extends HTMLElement {
  setConfig(config) {
    this.config = config;
    this.render();
  }

  render() {
    if (!this.config) return;
    
    const value = this.config.display_value || "No value configured";
    
    this.innerHTML = `
      <ha-card>
        <div style="
          display: flex; 
          justify-content: center; 
          align-items: center; 
          height: 100px; 
          font-weight: bold; 
          font-size: 24px;
          padding: 16px;
        ">
          ${value}
        </div>
      </ha-card>
    `;
  }

  set hass(hass) {
    // Called when HA state changes
  }

  getCardSize() {
    return 1;
  }

  static getConfigElement() {
    return document.createElement("pureflow-card-editor");
  }

  static getStubConfig() {
    return { display_value: "Hello World" };
  }
}

class PureFlowCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = config;
    this.render();
  }

  render() {
    this.innerHTML = `
      <div style="padding: 16px;">
        <label style="display: block; margin-bottom: 8px; font-weight: 500;">Display Value</label>
        <input 
          type="text" 
          value="${this._config.display_value || ''}" 
          style="width: 100%; padding: 8px; border: 1px solid var(--divider-color, #ccc); border-radius: 4px; background: var(--card-background-color, transparent); color: var(--primary-text-color, inherit);"
        >
      </div>
    `;
    
    const input = this.querySelector("input");
    input.addEventListener("input", (e) => this._valueChanged(e));
  }

  _valueChanged(ev) {
    if (!this._config) return;
    const newConfig = { ...this._config, display_value: ev.target.value };
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: newConfig } }));
  }
}

customElements.define("pureflow-card", PureFlowCard);
customElements.define("pureflow-card-editor", PureFlowCardEditor);

window.customCards = window.customCards || [];
window.customCards.push({
  type: "pureflow-card",
  name: "PureFlow Card",
  description: "A card that displays a bold centered value.",
});