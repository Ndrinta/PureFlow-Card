import {
  LitElement,
  html,
  css,
} from "https://unpkg.com/lit-element@2.0.1/lit-element.js?module";

class PureFlowCard extends LitElement {
  static get properties() {
    return {
      hass: {},
      config: {},
    };
  }

  setConfig(config) {
    if (!config.entity) {
      throw new Error("You need to define an entity");
    }
    this.config = config;
  }

  getCardSize() {
    return 3;
  }

  static getConfigElement() {
    return document.createElement("pure-flow-card-editor");
  }

  static getStubConfig() {
    return { entity: "sun.sun" };
  }

  render() {
    if (!this.config || !this.hass) {
      return html``;
    }

    const stateObj = this.hass.states[this.config.entity];

    if (!stateObj) {
      return html`
        <ha-card>
          <div class="not-found">Entity not found</div>
        </ha-card>
      `;
    }

    return html`
      <ha-card>
        <div class="card-content">
          <div class="name">${stateObj.attributes.friendly_name || this.config.entity}</div>
          <div class="state">${stateObj.state}</div>
        </div>
      </ha-card>
    `;
  }

  static get styles() {
    return css`
      ha-card {
        padding: 16px;
      }
      .card-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .name {
        font-weight: bold;
      }
    `;
  }
}

class PureFlowCardEditor extends LitElement {
  static get properties() {
    return {
      hass: {},
      _config: {},
    };
  }

  setConfig(config) {
    this._config = config;
  }

  configChanged(newConfig) {
    const event = new Event("config-changed", {
      bubbles: true,
      composed: true,
    });
    event.detail = { config: newConfig };
    this.dispatchEvent(event);
  }

  render() {
    if (!this.hass || !this._config) {
      return html``;
    }

    return html`
      <div class="card-config">
        <ha-entity-picker
          .hass=${this.hass}
          .value=${this._config.entity}
          @value-changed=${this._valueChanged}
          allow-custom-entity
        ></ha-entity-picker>
      </div>
    `;
  }

  _valueChanged(ev) {
    if (!this._config || !this.hass) {
      return;
    }
    const target = ev.target;
    if (this._config.entity === target.value) {
      return;
    }
    this.configChanged({
      ...this._config,
      entity: target.value,
    });
  }
}

customElements.define("pure-flow-card", PureFlowCard);
customElements.define("pure-flow-card-editor", PureFlowCardEditor);

window.customCards = window.customCards || [];
window.customCards.push({
  type: "pure-flow-card",
  name: "PureFlow Card",
  preview: true,
  description: "A simple pure flow card that displays an entity.",
});
