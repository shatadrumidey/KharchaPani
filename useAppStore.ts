# Material 3 Expressive (M3E) Exhaustive Component Guide

This document provides a word-for-word extraction of the M3E library documentation, including full implementation details, code examples, and complete API references.

## Getting Started

### Installation

```bash
npm i @m3e/web
```

### Usage

Import individual components:

```javascript
import "@m3e/web/button";
```

## Table of Contents

- [App Bar](#app-bar)
- [Autocomplete](#autocomplete)
- [Avatar](#avatar)
- [Badge](#badge)
- [Bottom Sheet](#bottom-sheet)
- [Breadcrumb](#breadcrumb)
- [Button Group](#button-group)
- [Button](#button)
- [Calendar](#calendar)
- [Card](#card)
- [Checkbox](#checkbox)
- [Chips](#chips)
- [Content Pane](#content-pane)
- [Datepicker](#datepicker)
- [Dialog](#dialog)
- [Divider](#divider)
- [Drawer Container](#drawer-container)
- [Expansion Panel](#expansion-panel)
- [FAB Menu](#fab-menu)
- [FAB](#fab)
- [Form Field](#form-field)
- [Heading](#heading)
- [Icon Button](#icon-button)
- [Icon](#icon)
- [List](#list)
- [Loading Indicator](#loading-indicator)
- [Menu](#menu)
- [Nav Bar](#nav-bar)
- [Nav Menu](#nav-menu)
- [Nav Rail](#nav-rail)
- [Paginator](#paginator)
- [Progress Indicator](#progress-indicator)
- [Radio Group](#radio-group)
- [Search](#search)
- [Segmented Button](#segmented-button)
- [Select](#select)
- [Shape](#shape)
- [Skeleton](#skeleton)
- [Slide Group](#slide-group)
- [Slider](#slider)
- [Snackbar](#snackbar)
- [Split Button](#split-button)
- [Split Pane](#split-pane)
- [Stepper](#stepper)
- [Switch](#switch)
- [Tabs](#tabs)
- [Textarea Autosize](#textarea-autosize)
- [Theme](#theme)
- [TOC](#toc)
- [Toolbar](#toolbar)
- [Tooltip](#tooltip)
- [Tree](#tree)

---

## App Bar


The m3e-app-bar component is a prominent user interface component that provides consistent access
        to key actions, navigation, and contextual information at the top of an application screen.

```javascript
import "@m3e/web/app-bar";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Anatomy

The m3e-app-bar component provides a structured layout for top-level navigation and contextual
        information. It exposes the following named slots:

```html
<m3e-app-bar>
  <m3e-icon-button slot="leading" aria-label="Back">
    <m3e-icon name="arrow_back"></m3e-icon>
  </m3e-icon-button>
  <span slot="title">Top 10 hiking trails</span>
  <span slot="subtitle">Discover popular trails</span>
  <m3e-icon-button slot="trailing" aria-label="Bookmark" variant="tonal">
    <m3e-icon name="bookmark" filled></m3e-icon>
  </m3e-icon-button>
</m3e-app-bar>
```

#### Sizes

There are three size variants: small (default), medium, and large. Use
        the size attribute to control an app bar's size.

```html
<m3e-app-bar size="medium">
  <!-- Content omitted for brevity -->
</m3e-app-bar>
<m3e-app-bar size="large">
  <!-- Content omitted for brevity -->
</m3e-app-bar>
```

#### Centered

A centered app bar ensures that its primary content — the title and optional
        subtitle — remains visually centered within the available horizontal space, regardless of the
        number or size of elements in the leading or trailing slots.

This is achieved through layout symmetry, not equal spacing. The title area is anchored to the center of the
        container, while icons on either side are allowed to vary in number or width without shifting the title's
        position.

```html
<m3e-app-bar centered>
  <!-- Content omitted for brevity -->
</m3e-app-bar>
```

#### Scroll effects

An m3e-app-bar can be attached to a scrollable container using the for attribute,
        which references the container's id. This establishes a scroll contract between the app bar and its content
        region. As the user scrolls:

This behavior enhances contextual clarity, signaling that content is in motion while preserving the app bar's
        role as a stable anchor.

```html
<div id="scrollContainer">
  <m3e-app-bar for="scrollContainer">
    <!-- Content omitted for brevity -->
  </m3e-app-bar>
  <div class="scroll-item">Scroll down to see the elevation effect</div>
</div>
<m3e-app-bar centered>
<style>
  #scrollContainer {
    overflow-y: auto;
    height: 300px;
  }
  m3e-app-bar[for="scrollContainer"] {
    position: sticky;
    top: 0;
  }
  .scroll-item {
    height: 400px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
```

### Accessibility

By default, app bars are given the ARIA role="banner" to identify them as the site-wide landmark
        region for branding, navigation, or contextual identity. This role signals to assistive technologies that the
        app bar serves as the top-level heading for the page or application.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/app-bar.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #scrollHandler |  | `` | `` |  |
| #frameLoadHandler |  | `` | `` |  |
| _base |  | `HTMLElement | undefined` | `` |  |
| _leadingIcon |  | `HTMLElement | undefined` | `` |  |
| _trailingIcon |  | `HTMLElement | undefined` | `` |  |
| centered | centered | `boolean` | `false` | Whether the title and subtitle are centered. |
| size | size | `AppBarSize` | `"small"` | The size of the bar. |
| [_control] |  | `WeakRef<HTMLElement> | undefined` | `` |  |
| [_firstUpdated] |  | `boolean` | `false` |  |
| htmlFor | for | `string | null` | `null` | The identifier of the interactive control to which this element is attached. |
| control |  | `` | `` | The interactive element to which this element is attached. |

#### Slots

| Name | Description |
| --- | --- |
| leading | Renders content positioned at the start of the bar. |
| subtitle | Renders the subtitle of the bar. |
| title | Renders the title of the bar. |
| trailing | Renders one or more action buttons aligned to the end of the bar. |
| leading-icon | Deprecated: use the `leading` slot. |
| trailing-icon | Deprecated: use the `trailing` slot. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-app-bar-container-color | `` | Background color of the app bar container. |
| --m3e-app-bar-container-color-on-scroll | `` | Background color of the app bar container when scrolled. |
| --m3e-app-bar-container-elevation | `` | Elevation (shadow) of the app bar container. |
| --m3e-app-bar-container-elevation-on-scroll | `` | Elevation (shadow) of the app bar container when scrolled. |
| --m3e-app-bar-title-text-color | `` | Color of the app bar title text. |
| --m3e-app-bar-subtitle-text-color | `` | Color of the app bar subtitle text. |
| --m3e-app-bar-padding-left | `` | Left padding for the app bar container. |
| --m3e-app-bar-padding-right | `` | Right padding for the app bar container. |
| --m3e-app-bar-small-container-height | `` | Height of the small app bar container. |
| --m3e-app-bar-small-title-text-font-size | `` | Font size for the small app bar title text. |
| --m3e-app-bar-small-title-text-font-weight | `` | Font weight for the small app bar title text. |
| --m3e-app-bar-small-title-text-line-height | `` | Line height for the small app bar title text. |
| --m3e-app-bar-small-subtitle-text-tracking | `` | Letter spacing (tracking) for the small app bar title text. |
| --m3e-app-bar-small-subtitle-text-font-size | `` | Font size for the small app bar subtitle text. |
| --m3e-app-bar-small-subtitle-text-font-weight | `` | Font weight for the small app bar subtitle text. |
| --m3e-app-bar-small-subtitle-text-line-height | `` | Line height for the small app bar subtitle text. |
| --m3e-app-bar-small-subtitle-text-tracking | `` | Letter spacing (tracking) for the small app bar subtitle text. |
| --m3e-app-bar-small-heading-padding-left | `` | Left padding for the small app bar heading. |
| --m3e-app-bar-small-heading-padding-right | `` | Right padding for the small app bar heading. |
| --m3e-app-bar-medium-container-height | `` | Height of the medium app bar container. |
| --m3e-app-bar-medium-container-height-with-subtitle | `` | Height of the medium app bar container with subtitle. |
| --m3e-app-bar-medium-title-text-font-size | `` | Font size for the medium app bar title text. |
| --m3e-app-bar-medium-title-text-font-weight | `` | Font weight for the medium app bar title text. |
| --m3e-app-bar-medium-title-text-line-height | `` | Line height for the medium app bar title text. |
| --m3e-app-bar-medium-subtitle-text-tracking | `` | Letter spacing (tracking) for the medium app bar title text. |
| --m3e-app-bar-medium-subtitle-text-font-size | `` | Font size for the medium app bar subtitle text. |
| --m3e-app-bar-medium-subtitle-text-font-weight | `` | Font weight for the medium app bar subtitle text. |
| --m3e-app-bar-medium-subtitle-text-line-height | `` | Line height for the medium app bar subtitle text. |
| --m3e-app-bar-medium-subtitle-text-tracking | `` | Letter spacing (tracking) for the medium app bar subtitle text. |
| --m3e-app-bar-medium-heading-padding-left | `` | Left padding for the medium app bar heading. |
| --m3e-app-bar-medium-heading-padding-right | `` | Right padding for the medium app bar heading. |
| --m3e-app-bar-medium-padding-top | `` | Top padding for the medium app bar. |
| --m3e-app-bar-medium-padding-bottom | `` | Bottom padding for the medium app bar. |
| --m3e-app-bar-medium-title-max-lines | `` | Maximum number of lines for the medium app bar title. |
| --m3e-app-bar-medium-subtitle-max-lines | `` | Maximum number of lines for the medium app bar subtitle. |
| --m3e-app-bar-large-container-height | `` | Height of the large app bar container. |
| --m3e-app-bar-large-container-height-with-subtitle | `` | Height of the large app bar container with subtitle. |
| --m3e-app-bar-large-title-text-font-size | `` | Font size for the large app bar title text. |
| --m3e-app-bar-large-title-text-font-weight | `` | Font weight for the large app bar title text. |
| --m3e-app-bar-large-title-text-line-height | `` | Line height for the large app bar title text. |
| --m3e-app-bar-large-subtitle-text-tracking | `` | Letter spacing (tracking) for the large app bar title text. |
| --m3e-app-bar-large-subtitle-text-font-size | `` | Font size for the large app bar subtitle text. |
| --m3e-app-bar-large-subtitle-text-font-weight | `` | Font weight for the large app bar subtitle text. |
| --m3e-app-bar-large-subtitle-text-line-height | `` | Line height for the large app bar subtitle text. |
| --m3e-app-bar-large-subtitle-text-tracking | `` | Letter spacing (tracking) for the large app bar subtitle text. |
| --m3e-app-bar-large-heading-padding-left | `` | Left padding for the large app bar heading. |
| --m3e-app-bar-large-heading-padding-right | `` | Right padding for the large app bar heading. |
| --m3e-app-bar-large-padding-top | `` | Top padding for the large app bar. |
| --m3e-app-bar-large-padding-bottom | `` | Bottom padding for the large app bar. |
| --m3e-app-bar-large-title-max-lines | `` | Maximum number of lines for the large app bar title. |
| --m3e-app-bar-large-subtitle-max-lines | `` | Maximum number of lines for the large app bar subtitle. |



---

## Autocomplete


The m3e-autocomplete component enhances an input field with a panel of suggested
        options.

```javascript
import "@m3e/web/autocomplete";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Basic usage

Begin by declaring the m3e-autocomplete element and populating it with a set of
        m3e-option elements. Each option represents a selectable value. When the user selects an option,
        its textual content becomes the input's displayed label and a change event is emitted. You can
        access the selected option via the selected property, or read its committed value through the
        value property.

To bind the autocomplete panel to an input, use the for attribute on m3e-autocomplete,
        setting it to match the id of the target input element.

The following example illustrates use of a m3e-autocomplete in conjunction with the
        m3e-form-field. See Form Field for more information.

```html
<m3e-form-field>
  <label slot="label" for="fruit">Choose your favorite fruit</label>
  <input id="fruit" />
</m3e-form-field>
<m3e-autocomplete for="fruit">
  <m3e-option>Apples</m3e-option>
  <m3e-option>Oranges</m3e-option>
  <m3e-option>Bananas</m3e-option>
  <m3e-option>Grapes</m3e-option>
</m3e-autocomplete>
```

#### Filter modes

By default, m3e-autocomplete will filter options using a case insensitive substring match. You can
        use the filter attribute to control this behavior. Supported values include:
        contains (default), starts-with, ends-with and none. In
        addition, use the case-sensitive attribute to control whether matching is case-sensitive.

The following example illustrates a case-sensitive prefix match.

```html
<m3e-form-field>
  <label slot="label" for="fruit">Choose your favorite fruit</label>
  <input id="fruit" value="Apple" />
</m3e-form-field>
<m3e-autocomplete for="fruit" filter="starts-with" case-sensitive>
  <!-- Options omitted for brevity -->
</m3e-autocomplete>
```

##### Custom filtering

Alternatively, you can provide a callback function using the filter property to control this
        behavior. Custom filters do not support automatic text highlighting, because the component cannot determine
        which parts of the text matched.

The following example shows how to set filter with logic for a custom case-insensitive prefix
        match.

```html
<m3e-form-field>
  <label slot="label" for="fruit">Choose your favorite fruit</label>
  <input id="fruit" value="Apple" />
</m3e-form-field>
<m3e-autocomplete class="custom-filter" for="fruit">
  <!-- Options omitted for brevity -->
</m3e-autocomplete>
```

```javascript
window.addEventListener("DOMContentLoaded", () => {
  for (const autocomplete of document.querySelectorAll("m3e-autocomplete.custom-filter")) {
    autocomplete.filter = (option, term) =>
      option.value.toLocaleLowerCase().startsWith(term.toLocaleLowerCase());
  }
});
```

#### No data

Use the no-data-label attribute to control the text announced and displayed when no options match.
        The no-data slot can be used to provide custom visual content for the empty state. Alternatively,
        use the hide-no-data attribute to suppress the empty-state UI entirely.

```html
<m3e-form-field>
  <label slot="label" for="fruit">Choose your favorite fruit</label>
  <input id="fruit" value="Pear" />
</m3e-form-field>
<m3e-autocomplete for="fruit" no-data-label="No data">
  <!-- Options omitted for brevity -->
</m3e-autocomplete>
```

#### Lazy loading

The m3e-autocomplete emits a query event that can be used to lazy-load options. The
        event fires only when the control is enabled and not read-only, under the following conditions:

Use the loading attribute to control whether the m3e-autocomplete presents a loading
        UI. The loading-label attribute controls the text announced and displayed when enabled and the
        loading slot can be used to provide custom visual content for the loading state. Use the
        hide-loading attribute to suppress the loading-state UI entirely. loading-label will
        still be announced when hidden.

##### Initial load

The following example illustrates lazy loading initial data when the input is focused. In addition,
        a m3e-loading-indicator is presented in the loading slot. See
        Loading Indicator for more information.

```html
<m3e-form-field>
  <label slot="label" for="state">State</label>
  <input id="state" />
</m3e-form-field>
<m3e-autocomplete for="state" class="lazy">
</m3e-autocomplete>
```

```javascript
const lazy = document.querySelector("m3e-autocomplete.lazy");
lazy.addEventListener("query", () => {
  if (!lazy.querySelector("m3e-option")) {
    lazy.loading = true;
    setTimeout(() => {
      usStates.forEach((state) => {
        const option = document.createElement("m3e-option");
        option.innerText = state;
        lazy.appendChild(option);
      });
      lazy.loading = false;
    }, 2000);
  }
});
```

##### Search as you type

The next example performs a search only after the user pauses typing. The loading indicator is not shown while
        the user is typing and appears only when an actual search request is made. If the user begins typing while a
        search is in progress, the loading indicator remains visible, the in-flight request is canceled, and a new
        search is started after debouncing. This example sets filter="none" to disable built-in filtering.

```html
<m3e-form-field>
  <label slot="label" for="state">State</label>
  <input id="state" />
</m3e-form-field>
<m3e-autocomplete for="state" filter="none" class="search">
</m3e-autocomplete>
```

```javascript
const search = document.querySelector("m3e-autocomplete.search");

let debounceTimer = -1;
let activeRequest = null;

search.addEventListener("query", (e) => {
  const term = e.detail.term?.trim().toLowerCase();

  // User is typing → reset debounce, but do NOT show loading yet
  clearTimeout(debounceTimer);

  // If user cleared the field
  if (!term) {
    // Cancel any in‑flight request
    if (activeRequest) activeRequest.abort();

    // Reset UI
    search.querySelectorAll("m3e-option").forEach((x) => x.remove());
    search.hideNoData = true;
    search.loading = false;
    return;
  }

  // Now a real search is happening → show loading
  search.loading = true;
  search.hideNoData = false;

  // If a request is already loading, keep showing loading
  // but cancel the old request
  if (activeRequest) activeRequest.abort();

  // Start debounce
  debounceTimer = setTimeout(() => {
    // Clear old results (so we don't show stale data)
    search.querySelectorAll("m3e-option").forEach((x) => x.remove());

    // Create a cancellable "request"
    const controller = new AbortController();
    activeRequest = controller;

    // Simulate async search
    setTimeout(() => {
      // If canceled, do nothing
      if (controller.signal.aborted) return;

      // Populate results
      usStates
        .filter((x) => x.toLowerCase().includes(term))
        .forEach((state) => {
          const option = document.createElement("m3e-option");
          option.innerText = state;
          search.appendChild(option);
        });

      search.loading = false;

      activeRequest = null;
    }, 2000);
  }, 300); // debounce delay
});
```

#### Requiring an option to be selected

By default, m3e-autocomplete accepts any value typed into the input field, regardless of whether it
        matches a listed option. To enforce selection from the available options, use the
        required attribute.

When required is set, the autocomplete behaves as follows:

```html
<m3e-form-field>
  <label slot="label" for="fruit">Choose your favorite fruit</label>
  <input id="fruit" value="Apple" />
</m3e-form-field>
<m3e-autocomplete for="fruit" required>
  <!-- Options omitted for brevity -->
</m3e-autocomplete>
```

#### Automatic activation

Use the auto-activate attribute to control whether the first option will automatically be
        activated.

```html
<m3e-form-field>
  <label slot="label" for="fruit">Choose your favorite fruit</label>
  <input id="fruit" />
</m3e-form-field>
<m3e-autocomplete for="fruit" auto-activate>
  <!-- Options omitted for brevity -->
</m3e-autocomplete>
```

#### Chips

The m3e-autocomplete pairs with m3e-input-chip-set to surface suggestions that users
        can select and convert into chips. See Chips for more information.

```html
<m3e-form-field>
  <label slot="label" for="fruit">Choose your favorite fruits</label>
  <m3e-input-chip-set aria-label="Enter favorite fruits">
    <input id="fruit" slot="input" placeholder="Add fruit..." />
  </m3e-input-chip-set>
</m3e-form-field>
<m3e-autocomplete for="fruit">
  <!-- Options omitted for brevity -->
</m3e-autocomplete>
```

### Accessibility

The m3e-autocomplete component follows the ARIA combobox interaction pattern. The
        associated text input receives role="combobox", while the dropdown panel applies
        role="listbox" to convey its structure to assistive technologies.

Options are given ARIA role="option", indicating that each item represents a selectable choice
        within a listbox context. This role enables assistive technologies to interpret and announce the options
        appropriately, supporting accessible navigation and selection behavior.

The aria-selected attribute reflects whether an option is currently selected. When an option is
        selected, aria-selected="true" is exposed to assistive technologies; otherwise, it is
        "false".

When disabled using the disabled attribute, aria-disabled="true" is used to convey to
        assistive technologies that an option is disabled.

The aria-activedescendant attribute is applied to the input element to indicate which
        option is currently active within the listbox. Instead of moving DOM focus to each option, the select retains
        focus while updating aria-activedescendant to reference the id of the focused
        m3e-option. This approach preserves focus management and enables assistive technologies to announce
        the active option during keyboard navigation, ensuring accessible and predictable interaction.

The aria-owns and aria-controls attributes are applied to the
        input element to establish an explicit relationship with the listbox popup. Both attributes
        reference the id of the listbox container, ensuring assistive technologies recognize the connection
        between the trigger and the controlled content. While aria-controls indicates that the select
        governs the visibility and behavior of the listbox, aria-owns asserts DOM ownership when the
        listbox is rendered outside the input's subtree.

The aria-expanded attribute reflects the current state of the listbox popup. When the listbox is
        open, aria-expanded="true" is set on the input element; when collapsed, it is set to
        false. This dynamic state enables screen readers to announce whether the listbox is expanded or
        collapsed, supporting accessible navigation and interaction.

Because listbox is designed for single-item selection, you should avoid placing additional
        interactive elements—such as buttons, checkboxes, or toggles—inside m3e-option. Nesting interactive
        controls within options disrupts expected navigation and interferes with screen reader behavior.

The component provides built-in ARIA-friendly announcements for loading, no-data, and results updates. These
        announcements are exposed through a polite aria-live region so assistive technologies receive
        timely, non-interruptive updates as the user types.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/autocomplete.js"></script>
```

You also need a module script for @m3e/option due to it being a dependency.

```html
<script type="module" src="/node_modules/@m3e/web/dist/option.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/anchoring": "/node_modules/@m3e/web/dist/core-anchoring.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js",
      "@m3e/web/option": "/node_modules/@m3e/web/dist/option.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| __nextId |  | `number` | `0` |  |
| #id |  | `` | ``m3e-autocomplete-${M3eAutocompleteElement.__nextId}`` |  |
| #menuId |  | `` | ``${this.#id}-menu`` |  |
| _options |  | `` | `new Array<M3eOptionElement>()` |  |
| #clone |  | `HTMLElement | undefined` | `` |  |
| #ignoreFocusVisible |  | `boolean` | `false` |  |
| #menu |  | `M3eOptionPanelElement | undefined` | `` |  |
| #ignoreHideMenuOnBlur |  | `boolean` | `false` |  |
| #inputChanged |  | `boolean` | `false` |  |
| #hasFocus |  | `boolean` | `false` |  |
| #mutationAbortController |  | `AbortController | undefined` | `` |  |
| #clickHandler |  | `` | `` |  |
| #formFieldPointerDownHandler |  | `` | `` |  |
| #focusHandler |  | `` | `` |  |
| #blurHandler |  | `` | `` |  |
| #keyDownHandler |  | `` | `` |  |
| #inputHandler |  | `` | `` |  |
| #changeHandler |  | `` | `` |  |
| #menuToggleHandler |  | `` | `` |  |
| #menuPointerDownHandler |  | `` | `` |  |
| #menuPointerUpHandler |  | `` | `` |  |
| #menuPressedOption |  | `M3eOptionElement | undefined` | `` |  |
| _listKeyManager |  | `` | `` |  |
| hideSelectionIndicator | hide-selection-indicator | `boolean` | `false` | Whether to hide the selection indicator. |
| required | required | `boolean` | `false` | Whether the user is required to make a selection when interacting with the autocomplete. |
| autoActivate | auto-activate | `boolean` | `false` | Whether the first option should be automatically activated. |
| caseSensitive | case-sensitive | `boolean` | `false` | Whether filtering is case sensitive. |
| filter | filter | `AutocompleteFilterMode | ((option: M3eOptionElement, term: string) => boolean)` | `"contains"` | Mode in which to filter options. |
| loading | loading | `boolean` | `false` | Whether options are being loaded. |
| hideNoData | hide-no-data | `boolean` | `false` | Whether to hide the menu when there are no options to show. |
| hideLoading | hide-loading | `boolean` | `false` | Whether to hide the menu when loading options. |
| loadingLabel | loading-label | `string` | `"Loading..."` | The text announced and presented when loading options. |
| noDataLabel | no-data-label | `string` | `"No options"` | The text announced and presented when no options are available for the current term. |
| resultsLabel | results-label | `string | ((count: number) => string)` | `(count) => `${count} options`` | The text announced when available options change for the current term. |
| panelClass | panel-class | `string` | `""` | Class or list of classes to be applied to the autocomplete's overlay panel. |
| options |  | `readonly M3eOptionElement[]` | `` | The options that can be selected. |
| selected |  | `M3eOptionElement | null` | `` | The selected option. |
| value |  | `string | null` | `` | The selected (enabled) value. |
| #options |  | `readonly M3eOptionElement[]` | `` |  |
| #input |  | `HTMLInputElement | null` | `` |  |
| #hasNoDataSlot |  | `boolean` | `` |  |
| #hasLoadingSlot |  | `boolean` | `` |  |
| #shouldShowMenu |  | `boolean` | `` |  |
| #formField |  | `M3eFormFieldElement | null` | `` |  |
| [_control] |  | `WeakRef<HTMLElement> | undefined` | `` |  |
| [_firstUpdated] |  | `boolean` | `false` |  |
| htmlFor | for | `string | null` | `null` | The identifier of the interactive control to which this element is attached. |
| control |  | `` | `` | The interactive element to which this element is attached. |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the options of the autocomplete. |
| loading | Renders content when loading options. |
| no-data | Renders content when there are no options to show. |

#### Events

| Name | Description |
| --- | --- |
| change | Emitted when the committed value changes due to selecting an option or clearing the input. |
| query | Emitted when the input is focused or when the user modifies its value. |
| toggle | Emitted when the options menu opens or closes. |



---

## Avatar


The m3e-avatar component is a reusable identity primitive that displays visual or textual
        representation with consistent sizing, shape, and typography.

```javascript
import "@m3e/web/avatar";
```

### Usage

The m3e-avatar component accepts multiple content types, allowing it to render textual initials,
        images, or icons depending on what is provided in its slot.

```html
<m3e-avatar>AB</m3e-avatar>
<m3e-avatar>
  <img src="[YOUR IMAGE URL HERE]" />
</m3e-avatar>
<m3e-avatar>
  <m3e-icon name="person"></m3e-icon>
</m3e-avatar>
```

### Accessibility

By default, avatars are not given an ARIA role, indicating that they are treated as neutral, non-semantic
        elements in the accessibility tree unless explicitly referenced or annotated.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/avatar.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"

    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the content of the avatar. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-avatar-size | `` | Size of the avatar. |
| --m3e-avatar-shape | `` | Border radius of the avatar. |
| --m3e-avatar-font-size | `` | Font size for the avatar. |
| --m3e-avatar-font-weight | `` | Font weight for the avatar. |
| --m3e-avatar-line-height | `` | Line height for the avatar. |
| --m3e-avatar-tracking | `` | Letter spacing for the avatar. |
| --m3e-avatar-color | `` | Background color of the avatar. |
| --m3e-avatar-label-color | `` | Text color of the avatar. |



---

## Badge


The m3e-badge component is a compact visual indicator for counts, presence, or emphasis that can be
        attached to icons, buttons, or other components.

```javascript
import "@m3e/web/badge";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Sizes

There are three size variants for a badge: small, medium (default), and
        large. Use the size attribute to control a badge's size.

```html
<m3e-badge size="small">10</m3e-badge>
<m3e-badge size="medium">10</m3e-badge>
<m3e-badge size="large">10</m3e-badge>
```

#### Anchoring

An m3e-badge can be anchored to another element using the for attribute, which
        references the target element's id. This creates a semantic and visual link, allowing the badge to
        track its anchor even across layout shifts.

To control placement, use the position attribute. These values define where the badge appears
        relative to its anchor:

These positions are bidi-aware, adapting automatically to left-to-right and right-to-left layouts. They
        honor expressive anchoring and layout clarity, even across responsive shifts.

```html
<m3e-button id="btn" variant="filled">Button</m3e-button>
<m3e-badge for="btn" position="above-after">AA</m3e-badge>
<m3e-badge for="btn" position="above-before">AB</m3e-badge>
<m3e-badge for="btn" position="below-before">BB</m3e-badge>
<m3e-badge for="btn" position="below-after">BA</m3e-badge>
<m3e-badge for="btn" position="before">BE</m3e-badge>
<m3e-badge for="btn" position="after">AF</m3e-badge>
<m3e-badge for="btn" position="above">A</m3e-badge>
<m3e-badge for="btn" position="below">B</m3e-badge>
```

### Accessibility

By default, badges are not given an ARIA role, indicating that they are treated as neutral, non-semantic
        elements in the accessibility tree unless explicitly referenced or annotated.

Use aria-describedby when attaching a badge to an interactive element.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/badge.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js",
      "@m3e/web/core/anchoring": "/node_modules/@m3e/web/dist/core-anchoring.js"

    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #directionalitySubscription |  | `() => void | undefined` | `` |  |
| #anchorCleanup |  | `() => void | undefined` | `` |  |
| size | size | `BadgeSize` | `"medium"` | The size of the badge. |
| position | position | `BadgePosition` | `"above-after"` | The position of the badge, when attached to another element. |
| [_control] |  | `WeakRef<HTMLElement> | undefined` | `` |  |
| [_firstUpdated] |  | `boolean` | `false` |  |
| htmlFor | for | `string | null` | `null` | The identifier of the interactive control to which this element is attached. |
| control |  | `` | `` | The interactive element to which this element is attached. |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the content of the badge. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-badge-shape | `` | Corner radius of the badge. |
| --m3e-badge-color | `` | Foreground color of badge content. |
| --m3e-badge-container-color | `` | Background color of the badge. |
| --m3e-badge-small-size | `` | Fixed dimensions for small badge. Used for minimal indicators (e.g. dot). |
| --m3e-badge-medium-size | `` | Height and min-width for medium badge. |
| --m3e-badge-medium-font-size | `` | Font size for medium badge label. |
| --m3e-badge-medium-font-weight | `` | Font weight for medium badge label. |
| --m3e-badge-medium-line-height | `` | Line height for medium badge label. |
| --m3e-badge-medium-tracking | `` | Letter spacing for medium badge label. |
| --m3e-badge-large-size | `` | Height and min-width for large badge. |
| --m3e-badge-large-font-size | `` | Font size for large badge label. |
| --m3e-badge-large-font-weight | `` | Font weight for large badge label. |
| --m3e-badge-large-line-height | `` | Line height for large badge label. |
| --m3e-badge-large-tracking | `` | Letter spacing for large badge label. |



---

## Bottom Sheet


The m3e-bottom-sheet component is a sheet used to show secondary content anchored to the bottom of
        the screen.

```javascript
import "@m3e/web/bottom-sheet";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

NOTE: this page is presented in a nested iframe.

#### Basic usage

Use the m3e-bottom-sheet to present content anchored to the bottom of the screen. Bottom sheets are
        closed by default. You can open a sheet using a m3e-bottom-sheet-trigger nested inside any
        clickable element. You can also open a sheet declaratively with the open attribute or
        programmatically with the show method. To close a sheet, use a
        m3e-bottom-sheet-action inside a clickable element, remove the open attribute, or call
        the hide method programmatically.

```html
<m3e-button>
  <m3e-bottom-sheet-trigger for="bottomSheet">
    Open bottom sheet
  </m3e-bottom-sheet-trigger>
</m3e-button>
<m3e-bottom-sheet id="bottomSheet">
  <m3e-action-list>
    <m3e-list-action>
      <m3e-bottom-sheet-action>Google Keep</m3e-bottom-sheet-action>
      <span slot="supporting-text">Add to a note</span>
    </m3e-list-action>
    <m3e-list-action>
      <m3e-bottom-sheet-action>Google Docs</m3e-bottom-sheet-action>
      <span slot="supporting-text">Embed in a document</span>
    </m3e-list-action>
  </m3e-action-list>
</m3e-bottom-sheet>
```

##### Lifecycle events

Bottom sheets emit four lifecycle events that reflect their transition between open and closed states. These
        events fire whether the sheet is opened programmatically, by a trigger, by keyboard interaction, or through user
        gestures.

These events give you full control over the sheet's lifecycle, including validation, analytics, and custom
        behaviors during open and close transitions.

#### Variants

Bottom sheets come in two variants: standard and modal. Both share the same
        anatomy and resizing behavior, but they differ in how they interact with the rest of the page. A standard bottom
        sheet is non-blocking. It sits above the page without trapping focus or preventing interaction with the
        underlying UI. A modal bottom sheet blocks interaction with the rest of the page until dismissed. It presents a
        backdrop (scrim), traps focus, supports autofocus on open, and restores focus to the trigger when closed.

Bottom sheets are standard by default. Add the modal attribute to m3e-bottom-sheet to
        create a modal bottom sheet.

```html
<!-- Trigger omitted for brevity -->
<m3e-bottom-sheet id="bottomSheet" modal>
    <!-- Content omitted for brevity -->
</m3e-bottom-sheet>
```

##### Modal behavior

When opened in modal mode, the bottom sheet behaves like a dialog and takes exclusive control of user
        interaction. Focus moves into the sheet automatically, and if any element inside the sheet has the
        autofocus attribute, it receives focus first. While the sheet is open, the rest of the document
        becomes inert, preventing keyboard and assistive-technology users from interacting with content behind the
        sheet. Page scrolling is also locked to keep the underlying layout stable.

Modal sheets display a scrim behind the sheet. Activating the scrim triggers a cancelable
        cancel event, allowing the sheet to close unless the you intercept it. When the sheet closes, focus
        is restored to the trigger that opened it, ensuring users return to their previous position in the page without
        losing context.

#### Drag handles

Bottom sheets support an optional drag handle at the top edge of the sheet. The handle consists of two parts:

Add the handle attribute to m3e-bottom-sheet to display the drag handle and use the
        handle-label attribute to provide an accessible label (defaults to "Drag handle").

```html
<!-- Trigger omitted for brevity -->
<m3e-bottom-sheet id="bottomSheet" modal handle>
    <!-- Content omitted for brevity -->
</m3e-bottom-sheet>
```

#### Detents

Detents define the vertical positions a bottom sheet can rest at. A sheet may have no detents, a single detent,
        or multiple detents. Detents control how the sheet resizes, how it responds to drag gestures, and how the handle
        button behaves.

Detents are declared using the detents attribute on m3e-bottom-sheet. Each detent
        represents a target height the sheet can snap to.

```html
<!-- Trigger omitted for brevity -->
<m3e-bottom-sheet id="bottomSheet" modal handle detents="fit half full">
    <!-- Content omitted for brevity -->
</m3e-bottom-sheet>
```

##### Types of detents

Bottom sheets support two kinds of detents: named detents and
        unit-based detents. Both define the vertical positions the sheet can snap to, but they serve
        different purposes.

Named detents are semantic height presets including collapsed, fit, half,
        and full that map to familiar bottom-sheet behaviors. They provide predictable, expressive sizing
        without requiring you to think in pixels or percentages.

Unit-based detents use explicit measurements (percentages or pixels) to give you precise control over the
        sheet's height. These behave just like named detents but allow for custom layouts and fine-tuned sizing.

You can mix and match named and unit-based detents in any order. The sheet snaps between them based on drag
        gestures, velocity, and the order in which they are declared.

##### Initial height

The initial height defines the sheet's entry point into the interaction model. For example:

When a bottom sheet opens, it snaps to its initial detent. By default, this is the first detent listed in the
        detents attribute. You can override this by setting the detent attribute (zero-based
        index), which selects the detent the sheet should open to.

In the following example, the sheet opens at half instead of fit.

```html
<!-- Trigger omitted for brevity -->
<m3e-bottom-sheet id="bottomSheet" modal handle detents="fit half full" detent="1">
    <!-- Content omitted for brevity -->
</m3e-bottom-sheet>
```

You can also set the initial detent on a m3e-bottom-sheet-trigger using its
        detent attribute, allowing each trigger to open the sheet at a different height.

```html
<m3e-button>
  <m3e-bottom-sheet-trigger for="bottomSheet" detent="1">
    Open draggable modal bottom sheet with detents at half via trigger
  </m3e-bottom-sheet-trigger>
</m3e-button>
<m3e-bottom-sheet id="bottomSheet" modal handle detents="fit half full">
  <!-- Content omitted for brevity -->
</m3e-bottom-sheet>
```

##### Collapsed height

The collapsed state always includes the sheet's header. This ensures the sheet remains visible, discoverable,
        and interactive even at its lowest detent. You can optionally reveal a portion of the content area beneath the
        header by setting the --m3e-bottom-sheet-peek-height CSS custom property. This value applies only
        to the content area and defaults to 0px, meaning the collapsed state shows the header alone.

When the sheet is collapsed, the content area is always marked inert. This applies whenever the sheet's rendered
        height falls at or below the combined height of the header and the configured peek height. In this state, only
        the header is interactive; the content cannot receive focus, pointer events, or screen-reader navigation. This
        prevents users from interacting with partially hidden elements and ensures the collapsed state behaves as a
        non-interactive preview. The content becomes interactive again only after the sheet expands above the collapsed
        height.

```html
<!-- Trigger omitted for brevity -->
<m3e-bottom-sheet 
  id="bottomSheet"
  modal 
  handle 
  detents="collapsed fit half full"
  style="--m3e-bottom-sheet-peek-height: 36px">
  <!-- Content omitted for brevity -->
</m3e-bottom-sheet>
```

#### Hideability

A bottom sheet is hideable when it can be dismissed by dragging downward past its lowest detent. This allows the
        sheet to behave like a modal dialog or a temporary surface that can be fully removed from view. You enable this
        behavior by adding the hideable attribute to m3e-bottom-sheet.

```html
<!-- Trigger omitted for brevity -->
<m3e-bottom-sheet id="bottomSheet" modal handle hideable>
    <!-- Content omitted for brevity -->
</m3e-bottom-sheet>
```

```html
<!-- Trigger omitted for brevity -->
<m3e-bottom-sheet id="bottomSheet" modal handle hideable detents="fit half full">
    <!-- Content omitted for brevity -->
</m3e-bottom-sheet>
```

#### Headers

The m3e-bottom-sheet provides a header named slot for supplying custom content within
        the sheet's draggable header region. When a header is provided, it appears directly below the optional drag
        handle. The handle, if enabled, is never replaced by custom header content.

If the handle is not enabled, the entire header region—including any slotted header content—remains draggable.
        This ensures the sheet always preserves a reliable drag surface regardless of whether a handle is present. If
        dragging is undesired, place header content in the default slot and omit the handle attribute.

```html
<!-- Trigger omitted for brevity -->
<m3e-bottom-sheet id="bottomSheet" modal handle hideable detents="collapsed fit half full">
  <m3e-heading id="sheetTitle" slot="header" variant="title" size="large">
    Choose a destination
  </m3e-heading>
    <!-- Content omitted for brevity -->
</m3e-bottom-sheet>
```

### Accessibility

Standard bottom sheets use role="region", which identifies the sheet as a labeled section of the
        page. Because they are not modal, they do not trap focus, support autofocus, or block interaction with the rest
        of the document.

Bottom sheets are typically opened by a trigger element. The primary trigger exposes the correct ARIA
        relationships so assistive technologies understand that activating it will reveal the sheet. The trigger
        automatically receives aria-controls referencing the sheet's id, and its
        aria-expanded attribute is updated as the sheet opens and closes. Standard sheets are also labelled
        by their primary trigger when that trigger provides an id. Secondary triggers do not participate in
        ARIA ownership and receive no accessibility attributes; they simply open the sheet. Triggers are considered
        primary by default; use the secondary attribute on m3e-bottom-sheet-trigger to opt out
        of ARIA ownership when multiple triggers open the same sheet.

Modal bottom sheets use role="dialog" and aria-modal="true", which identify the sheet
        as a blocking interaction surface. Unlike standard sheets, modal sheets trap focus, prevent interaction with the
        rest of the page, and require an explicit action to dismiss. The sheet must have an accessible name, provided by
        either aria-labelledby or aria-label, so assistive technologies can announce its
        purpose when it opens.

Modal sheets are also opened by a trigger element. The trigger communicates that activating it will open a modal
        dialog by receiving aria-haspopup="dialog".

Modal sheets trap focus and keyboard navigation is contained within the sheet while it is open. Tabbing cycles
        through the sheet's focusable elements, wrapping from the last element back to the first. The rest of the page
        is made inert, preventing background content from receiving focus or pointer interaction. When the sheet is
        dismissed, focus returns to the trigger that opened it, preserving user context and aligning with established
        dialog accessibility patterns.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/bottom-sheet.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| __openSheet |  | `M3eBottomSheetElement | undefined` | `` |  |
| #documentClickHandler |  | `` | `` |  |
| #documentKeyDownHandler |  | `` | `` |  |
| #windowResizeHandler |  | `` | `` |  |
| #velocityTracker |  | `` | `new VelocityTracker()` |  |
| #scrollLockController |  | `` | `new ScrollLockController(this)` |  |
| #inertController |  | `` | `new InertController(this)` |  |
| #resizeController |  | `` | `new ResizeController(this, { target: null, skipInitial: true, callback: (x) => this.#handleSectionResize(x), })` |  |
| #trigger |  | `Element | null` | `null` |  |
| #dragState |  | `{
    startY: number;
    startHeight: number;
    effectiveMaxHeight: number;
    maxHeight: number;
    minHeight: number;
  } | undefined` | `` |  |
| #dragged |  | `boolean` | `false` |  |
| #activeDetent |  | `number` | `0` |  |
| #requestDetent |  | `number | undefined` | `` |  |
| #cachedContentHeight |  | `number` | `0` |  |
| #cachedHeaderHeight |  | `number` | `0` |  |
| #snapAnimation |  | `Animation | undefined` | `` |  |
| modal | modal | `boolean` | `false` | Whether the bottom sheet behaves as modal. |
| open | open | `boolean` | `false` | Whether the bottom sheet is open. |
| handle | handle | `boolean` | `false` | Whether to display a drag handle and enable the top region of the sheet as a gesture surface for dragging between detents. |
| handleLabel | handle-label | `string` | `"Drag handle"` | The accessible label given to the drag handle. |
| detents | detents | `string[]` | `[]` | Detents (discrete height states) the sheet can snap to. |
| detent | detent | `number` | `0` | The zero‑based index of the detent the sheet should open to. |
| hideable | hideable | `boolean` | `false` | Whether the bottom sheet can hide when its swiped down. |
| hideFriction | hide-friction | `number` | `0.5` | The friction coefficient to hide the sheet. |
| overshootLimit | overshoot-limit | `number` | `4` | A fractional value, between 0 and 100, indicating the maximum visual overshoot allowed when dragging past the minimum or maximum size. |
| [_wasConnected] |  | `boolean` | `false` |  |
| formAssociated |  | `` | `formAssociated` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the content of the sheet. |
| header | Renders the header of the sheet. |

#### Events

| Name | Description |
| --- | --- |
| opening | Emitted when the sheet begins to open. |
| closing | Emitted when the sheet begins to close. |
|  |  |
| cancel | Emitted when the sheet is cancelled. |
| opened | Emitted when the sheet has opened. |
| closed | Emitted when the sheet has closed. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-bottom-sheet-width | `` | The width of the sheet. |
| --m3e-bottom-sheet-max-width | `` | The maximum width of the sheet. |
| --m3e-bottom-sheet-container-color | `` | The background color of the sheet container. |
| --m3e-bottom-sheet-elevation | `` | The elevation level when not modal. |
| --m3e-bottom-sheet-modal-elevation | `` | The elevation level when modal. |
| --m3e-bottom-sheet-full-elevation | `` | The elevation level when full height. |
| --m3e-bottom-sheet-z-index | `` | The z-index of the non-modal sheet. |
| --m3e-bottom-sheet-minimized-container-shape | `` | The border radius when minimized. |
| --m3e-bottom-sheet-container-shape | `` | The border radius of the sheet container. |
| --m3e-bottom-sheet-full-container-shape | `` | The border radius when full height. |
| --m3e-bottom-sheet-scrim-color | `` | The color of the scrim overlay. |
| --m3e-bottom-sheet-scrim-opacity | `` | The opacity of the scrim overlay. |
| --m3e-bottom-sheet-peek-height | `` | The visible height when minimized. |
| --m3e-bottom-sheet-compact-top-space | `` | The top space in compact mode. |
| --m3e-bottom-sheet-top-space | `` | The top space in standard mode. |
| --m3e-bottom-sheet-padding-block | `` | The vertical padding. |
| --m3e-bottom-sheet-padding-inline | `` | The horizontal padding. |
| --m3e-bottom-sheet-handle-container-height | `` | The height of the drag handle container. |
| --m3e-bottom-sheet-handle-width | `` | The width of the drag handle. |
| --m3e-bottom-sheet-handle-height | `` | The height of the drag handle. |
| --m3e-bottom-sheet-handle-shape | `` | The border radius of the handle. |
| --m3e-bottom-sheet-handle-color | `` | The color of the drag handle. |
| --m3e-bottom-sheet-handle-focus-ring-offset | `` | The offset of the focus ring around the handle. |
| --m3e-bottom-sheet-color | `` | The foreground (text) color of the sheet. |
| --m3e-bottom-sheet-content-font-size | `` | Font size for the sheet content. |
| --m3e-bottom-sheet-content-font-weight | `` | Font weight for the sheet content. |
| --m3e-bottom-sheet-content-line-height | `` | Line height for the sheet content. |
| --m3e-bottom-sheet-content-tracking | `` | Letter spacing (tracking) for the sheet content. |
| --m3e-bottom-sheet-header-font-size | `` | Font size for the sheet header. |
| --m3e-bottom-sheet-header-font-weight | `` | Font weight for the sheet header. |
| --m3e-bottom-sheet-header-line-height | `` | Line height for the sheet header. |
| --m3e-bottom-sheet-header-tracking | `` | Letter spacing (tracking) for the sheet header. |



---

## Breadcrumb


The m3e-breadcrumb and m3e-breadcrumb-item components work together to display a
        hierarchical navigation trail.

```javascript
import "@m3e/web/breadcrumb";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Anatomy

To create a breadcrumb trail, place your items inside an m3e-breadcrumb element. Each
        m3e-breadcrumb-item represents one level in the navigation hierarchy, starting with the broadest
        level and ending with the most specific. The final item is treated as the current level automatically, while the
        earlier items describe the path that leads to it.

```html
<m3e-breadcrumb>
  <m3e-breadcrumb-item>Dashboard</m3e-breadcrumb-item>
  <m3e-breadcrumb-item>Reports</m3e-breadcrumb-item>
  <m3e-breadcrumb-item>Annual</m3e-breadcrumb-item>
</m3e-breadcrumb>
```

#### Links

Breadcrumb items can also behave like links by specifying a URL using the href attribute. You can
        also specify target, and rel similar to native anchor tags. Links are not supported
        for the last item in a breadcrumb because the current level is not interactive.

```html
<m3e-breadcrumb>
  <m3e-breadcrumb-item href="https://developer.mozilla.org/en-US/docs/Web" target="_blank">Web</m3e-breadcrumb-item>
  <!-- Additional items omitted for brevity -->
</m3e-breadcrumb>
```

#### Icons

Use the icon slot to render an icon before the label of an item. For icon-only items, simply place
        an icon in the default slot. Use item-label to provide an accessible label to the inner button of
        an icon-only item.

When using m3e-icon, the icon in the current breadcrumb item will automatically be filled.

```html
<m3e-breadcrumb>
  <m3e-breadcrumb-item item-label="Dashboard">
    <m3e-icon name="dashboard"></m3e-icon>
  </m3e-breadcrumb-item>
  <m3e-breadcrumb-item>
    <m3e-icon slot="icon" name="analytics"></m3e-icon>Reports
  </m3e-breadcrumb-item>
  <m3e-breadcrumb-item>
    <m3e-icon slot="icon" name="calendar_month"></m3e-icon>Annual
  </m3e-breadcrumb-item>
</m3e-breadcrumb>
```

#### Custom separators

Use the separator slot to provide a custom visual separator. The slotted element is cloned into
        each item's shadow root, replacing the default separator.

```html
<m3e-breadcrumb>
  <span slot="separator">/</span>
  <m3e-breadcrumb-item>Dashboard</m3e-breadcrumb-item>
  <!-- Additional items omitted for brevity -->
</m3e-breadcrumb>
```

#### Wrapping

Breadcrumbs do not wrap by default. When horizontal space is limited, the last item is truncated with an
        ellipsis. Use the wrap attribute if you want the breadcrumb to wrap lines instead.

```html
<m3e-breadcrumb wrap>
  <!-- Items omitted for brevity -->
</m3e-breadcrumb>
```

### Accessibility

Breadcrumbs are given ARIA role="navigation", indicating that the component represents a
        navigational landmark. Internally, breadcrumbs organize items within a list, with each item exposed using ARIA
        role="listitem" to identify it as a step in the breadcrumb trail for assistive technologies. Each
        breadcrumb item encapsulates its slotted content in either an element with role="button" or
        role="link", with the role chosen based on whether an href attribute is set.

Separators have aria-hidden="true" to ensure they are always hidden from assistive technologies.

When disabled, a breadcrumb item applies aria-disabled="true" to the internal button or link to
        convey to assistive technologies that the item is present but not actionable.

When current is set, the item becomes non-interactive and exposes only
        role="listitem". No internal button or link is rendered, and no interactive role is applied. The
        component reflects the value of current to aria-current on the internal wrapper
        element that contains the slotted content. If no current value is explicitly provided, the last
        breadcrumb item automatically receives aria-current="page" to indicate the user's current position.
        The current attribute accepts the same values as the ARIA aria-current attribute,
        including page, step, location, date, time, and
        true.

For icon-only items, use the item-label attribute to provide an accessible name for the item's
        internal button or link.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/breadcrumb.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #customSeparator |  | `Element[]` | `[]` |  |
| wrap | wrap | `boolean` | `false` | Whether items wrap to a new line. |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders breadcrumb items. |
| separator | Renders a custom separator between breadcrumb items. |



---

## Button Group


The m3e-button-group component arranges multiple into a unified, expressive layout.

```javascript
import "@m3e/web/button-group";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Variants

There are two appearance variants: standard (default) and connected. Use the
        variant attribute to change the appearance.

Standard button groups add interaction between adjacent buttons

```html
<m3e-button-group>
  <m3e-icon-button>
    <m3e-icon name="arrow_back"></m3e-icon>
  </m3e-icon-button>
  <m3e-icon-button>
    <m3e-icon name="arrow_forward"></m3e-icon>
  </m3e-icon-button>
  <m3e-icon-button width="wide" variant="filled">
    <m3e-icon name="add"></m3e-icon>
  </m3e-icon-button>
  <m3e-icon-button>
    <m3e-icon name="picture_in_picture"></m3e-icon>
  </m3e-icon-button>
  <m3e-icon-button>
    <m3e-icon name="more_vert"></m3e-icon>
  </m3e-icon-button>
</m3e-button-group>
```

Connected button groups behave similarly to standard groups, except they don't affect adjacent buttons and fill
        available space.

```html
<m3e-button-group variant="connected">
  <m3e-button variant="tonal" toggle>Start</m3e-button>
  <m3e-button variant="tonal" toggle>Directions</m3e-button>
  <m3e-button variant="tonal" toggle>Share</m3e-button>
</m3e-button-group>
```

Icon buttons will also grow to fill available space.

#### Sizes

There are five size variants used to control spacing between button:
        extra-small, small (default), medium, large, and
        extra-large. Use the size attribute control spacing. To create buttons with a uniform
        size, set each button's size to the same size as the button group.

```html
<m3e-button-group size="large">
  <m3e-icon-button size="large">
    <m3e-icon name="arrow_back"></m3e-icon>
  </m3e-icon-button>
  <m3e-icon-button size="large">
    <m3e-icon name="arrow_forward"></m3e-icon>
  </m3e-icon-button>
  <m3e-icon-button size="large" width="wide" variant="filled">
    <m3e-icon name="add"></m3e-icon>
  </m3e-icon-button>
  <m3e-icon-button size="large">
    <m3e-icon name="picture_in_picture"></m3e-icon>
  </m3e-icon-button>
  <m3e-icon-button size="large">
    <m3e-icon name="more_vert"></m3e-icon>
  </m3e-icon-button>
</m3e-button-group>
```

Connected button groups always have the same spacing between buttons, regardless of size.

```html
<m3e-button-group size="large" variant="connected">
  <m3e-button variant="tonal" size="large" toggle>Start</m3e-button>
  <m3e-button variant="tonal" size="large" toggle>Directions</m3e-button>
  <m3e-button variant="tonal" size="large" toggle>Share</m3e-button>
</m3e-button-group>
```

#### Selection

Button groups containing toggle buttons support both single-select and multi-select modes. Use the
        multi attribute to allow multiple toggle buttons to be selected simultaneously.

```html
<m3e-button-group multi>
  <m3e-icon-button variant="tonal" toggle>
    <m3e-icon name="format_bold"></m3e-icon>
  </m3e-icon-button>
  <m3e-icon-button variant="tonal" toggle>
    <m3e-icon name="format_italic"></m3e-icon>
  </m3e-icon-button>
  <m3e-icon-button variant="tonal" toggle>
    <m3e-icon name="format_underlined"></m3e-icon>
  </m3e-icon-button>
</m3e-button-group>
```

### Accessibility

By default, button groups are given the ARIA role group, indicating a set of related user interface
        elements that are grouped together. For a single-select group containing one or more toggle buttons, button
        groups are given the ARIA role radiogroup and buttons are given the role radio.

Always provide an accessible label via aria-label or aria-labelledby for each button
        group.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/button-group.js"></script>
```

You also need a module script for @m3e/button and @m3e/icon-button due to being a
        dependency.

```html
<script type="module" src="/node_modules/@m3e/web/dist/button.js"></script>
<script type="module" src="/node_modules/@m3e/web/dist/icon-button.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #pressedController |  | `` | `new PressedController(this, { target: null, capture: true, minPressedDuration: 150, isPressedKey: (key) => key === " ", callback: (pressed) => { if (!this._base) return; if (!pressed || this.variant === "connected") { this._base.style.removeProperty("--_button-group-width"); this._base.classList.remove("pressed"); } else { this._base.classList.add("pressed"); this._base.style.setProperty("--_button-group-width", `${this._base.getBoundingClientRect().width}px`); } }, })` |  |
| _base |  | `HTMLElement | undefined` | `` |  |
| variant | variant | `ButtonGroupVariant` | `"standard"` | The appearance variant of the group. |
| size | size | `ButtonGroupSize` | `"small"` | The size of the group. |
| multi | multi | `boolean` | `false` | Whether multiple toggle buttons can be selected. |
| buttons |  | `ReadonlyArray<M3eButtonElement | M3eIconButtonElement>` | `` | The buttons contained by the group. |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the buttons of the group. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-standard-button-group-extra-small-spacing | `` | Spacing between buttons in standard variant, extra-small size. |
| --m3e-standard-button-group-small-spacing | `` | Spacing between buttons in standard variant, small size. |
| --m3e-standard-button-group-medium-spacing | `` | Spacing between buttons in standard variant, medium size. |
| --m3e-standard-button-group-large-spacing | `` | Spacing between buttons in standard variant, large size. |
| --m3e-standard-button-group-extra-large-spacing | `` | Spacing between buttons in standard variant, extra-large size. |
| --m3e-connected-button-group-spacing | `` | Spacing between buttons in connected variant. |
| --m3e-connected-button-group-extra-small-inner-shape | `` | Corner shape for connected variant, extra-small size. |
| --m3e-connected-button-group-extra-small-inner-pressed-shape | `` | Pressed corner shape for connected variant, extra-small size. |
| --m3e-connected-button-group-small-inner-shape | `` | Corner shape for connected variant, small size. |
| --m3e-connected-button-group-small-inner-pressed-shape | `` | Pressed corner shape for connected variant, small size. |
| --m3e-connected-button-group-medium-inner-shape | `` | Corner shape for connected variant, medium size. |
| --m3e-connected-button-group-medium-inner-pressed-shape | `` | Pressed corner shape for connected variant, medium size. |
| --m3e-connected-button-group-large-inner-shape | `` | Corner shape for connected variant, large size. |
| --m3e-connected-button-group-large-inner-pressed-shape | `` | Pressed corner shape for connected variant, large size. |
| --m3e-connected-button-group-extra-large-inner-shape | `` | Corner shape for connected variant, extra-large size. |
| --m3e-connected-button-group-extra-large-inner-pressed-shape | `` | Pressed corner shape for connected variant, extra-large size. |



---

## Button


The m3e-button component is a semantic, expressive UI primitive users interact with to perform an
        action.

```javascript
import "@m3e/web/button";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Variants

There are five button appearance variants: elevated, filled, tonal,
        outlined, and text (default). Use the variant attribute to change the
        appearance.

```html
<m3e-button variant="elevated">Elevated</m3e-button>
<!-- Additional variants omitted for brevity -->
```

#### Shapes

Buttons can come in two shapes: rounded (default) or square. Use the
        shape attribute to control the shape of a button.

```html
<m3e-button variant="elevated" shape="square">Square Elevated</m3e-button>
<!-- Additional variants omitted for brevity -->
```

#### Sizes

There are five size variants which can be used to add or remove emphasis:
        extra-small, small (default), medium, large, and
        extra-large. Use the size attribute to control a button's size.

```html
<m3e-button variant="tonal" size="extra-small">Extra Small</m3e-button>
<!-- Additional sizes omitted for brevity -->
```

#### Icons

Use the icon slot to render an icon before the button's label. In addition, use the
        trailing-icon slot to render an icon after the button's label. While not required, the following
        example uses the m3e-icon component from @m3e/icon to present icons using Material
        Symbols.

```html
<m3e-button variant="tonal">
  <m3e-icon slot="icon" name="send"></m3e-icon>Send
</m3e-button>
<m3e-button variant="tonal">
  Open<m3e-icon slot="trailing-icon" name="open_in_new_window"></m3e-icon>
</m3e-button>
```

#### Toggle

Use the toggle attribute to control whether a button can be used for binary selection and the
        selected attribute to control the selected state. When clicked, a cancellable
        input event is emitted followed by a change event. To cancel selection change, call
        preventDefault during input.

```html
<m3e-button variant="elevated" toggle>Elevated Toggle</m3e-button>
<!-- Additional variants omitted for brevity -->
```

In addition, you can use the selected and selected-icon slots to specify an alternate
        label and icon when selected. When using the m3e-icon to present icons, the icon will automatically
        be filled when a button is selected.

```html
<m3e-button variant="filled" toggle>
  <m3e-icon slot="icon" name="play_arrow"></m3e-icon>
  <m3e-icon slot="selected-icon" name="stop"></m3e-icon>
  Start
  <span slot="selected">Stop</span>
</m3e-button>
```

#### Disabling

Use the disabled attribute to disable a button. By default, disabled buttons are not focusable with
        the keyboard. You can use the disabled-interactive attribute to support
        focusability of disabled controls
        to increase their discoverability.

```html
<m3e-button variant="filled" disabled>Disabled</m3e-button>
<m3e-button variant="filled" disabled-interactive>Disabled Interactive</m3e-button>
```

#### Types

Use the type attribute to control the behavior of a button. By default, type is
        button. You can change this to submit or reset to submit or reset a
        parenting form when clicked. When submitting a form, you can use the name and
        value attributes to specify a value.

#### Links

Buttons can also behave like links by specifying a URL using the href attribute. You can also
        specify target, rel and download similar to native anchor tags.

```html
<m3e-button variant="tonal" href="https://www.google.com" target="_blank">
  Google<m3e-icon slot="trailing-icon" name="open_in_new_window"></m3e-icon>
</m3e-button>
```

### Accessibility

By default, buttons are given the ARIA role button, indicating they are clickable elements that
        trigger actions.

Icons slots have aria-hidden="true" to ensure icons are always hidden from assistive technologies.

When disabling using either the disabled or disabled-interactive attribute,
        aria-disabled="true" is used to convey to assistive technologies that the button is disabled. If
        disabled using disabled-interactive, tabindex is retained to convey that the button
        continues to be interactive.

When href is specified, the ARIA role link is used instead of button to
        convey the button provides an interactive reference to a resource. In addition, the component presents an
        internal anchor, hidden from assistive technologies, used to invoke native browser features such a context menu
        options and tooltips.

For toggle buttons, aria-pressed is used to convey the selected state, even when disabled.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/button.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| _base |  | `HTMLElement | undefined` | `` |  |
| _elevation |  | `M3eElevationElement | undefined` | `` |  |
| _focusRing |  | `M3eFocusRingElement | undefined` | `` |  |
| _stateLayer |  | `M3eStateLayerElement | undefined` | `` |  |
| _ripple |  | `M3eRippleElement | undefined` | `` |  |
| #clickHandler |  | `` | `` |  |
| variant | variant | `ButtonVariant` | `"text"` | The appearance variant of the button. |
| shape | shape | `ButtonShape` | `"rounded"` | The shape of the button. |
| size | size | `ButtonSize` | `"small"` | The size of the button. |
| toggle | toggle | `boolean` | `false` | Whether the button will toggle between selected and unselected states. |
| selected | selected | `boolean` | `false` | Whether the toggle button is selected. |
| grouped |  | `` | `` | Whether the button is contained by a button group. |
| #keyPressed |  | `boolean` | `false` |  |
| #keyDownHandler |  | `` | `` |  |
| #keyUpHandler |  | `` | `` |  |
| #focusOutHandler |  | `` | `` |  |
| [_clickHandler] |  | `` | `` |  |
| href | href | `string` | `""` | The URL to which the link button points. |
| target | target | `LinkTarget` | `""` | The target of the link button. |
| rel | rel | `string` | `""` | The relationship between the `target` of the link button and the document. |
| download | download | `string | null` | `null` | A value indicating whether the `target` of the link button will be downloaded, optionally specifying the new name of the file. |
| formAssociated |  | `boolean` | `true` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| name | name | `` | `` | The name of the element, submitted as a pair with the element's `value` as part of form data, when the element is used to submit a form. |
| value | value | `` | `` | The value associated with the element's name when it's submitted with form data. |
| type | type | `FormSubmitterType` | `"button"` | The type of the element. |
| [_tabindex] |  | `number` | `0` |  |
| [_suppressedEventHandler] |  | `` | `` |  |
| disabledInteractive | disabled-interactive | `boolean` | `false` | Whether the element is disabled and interactive. |
| disabled | disabled | `boolean` | `false` | Whether the element is disabled. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the label of the button. |
| icon | Renders an icon before the button's label. |
| selected | Renders the label of the button, when selected. |
| selected-icon | Renders an icon before the button's label, when selected. |
| trailing-icon | Renders an icon after the button's label. |

#### Events

| Name | Description |
| --- | --- |
| input | Dispatched when a toggle button's selected state changes. |
| change | Dispatched when a toggle button's selected state changes. |
| click | Emitted when the element is clicked. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-button-container-height | `` | Height of the button container, for all size variants. |
| --m3e-button-outline-thickness | `` | Thickness of the button outline, for all size variants. |
| --m3e-button-label-text-font-size | `` | Font size for the label text, for all size variants. |
| --m3e-button-label-text-font-weight | `` | Font weight for the label text, for all size variants. |
| --m3e-button-label-text-line-height | `` | Line height for the label text, for all size variants. |
| --m3e-button-label-text-tracking | `` | Letter tracking for the label text, for all size variants. |
| --m3e-button-icon-size | `` | Size of the icon, for all size variants. |
| --m3e-button-shape-round | `` | Corner radius for round shape, for all size variants. |
| --m3e-button-shape-square | `` | Corner radius for square shape, for all size variants. |
| --m3e-button-selected-shape-round | `` | Corner radius when selected (round), for all size variants. |
| --m3e-button-selected-shape-square | `` | Corner radius when selected (square), for all size variants. |
| --m3e-button-shape-pressed-morph | `` | Corner radius when pressed, for all size variants. |
| --m3e-button-leading-space | `` | Space before icon or label, for all size variants. |
| --m3e-button-trailing-space | `` | Space after icon or label, for all size variants. |
| --m3e-button-icon-label-space | `` | Space between icon and label, for all size variants. |
| --m3e-button-extra-small-container-height | `` | Height of the button container, for the extra-small size variant. |
| --m3e-button-extra-small-outline-thickness | `` | Thickness of the button outline, for the extra-small size variant. |
| --m3e-button-extra-small-label-text-font-size | `` | Font size for the label text, for the extra-small size variant. |
| --m3e-button-extra-small-label-text-font-weight | `` | Font weight for the label text, for the extra-small size variant. |
| --m3e-button-extra-small-label-text-line-height | `` | Line height for the label text, for the extra-small size variant. |
| --m3e-button-extra-small-label-text-tracking | `` | Letter tracking for the label text, for the extra-small size variant. |
| --m3e-button-extra-small-icon-size | `` | Size of the icon, for the extra-small size variant. |
| --m3e-button-extra-small-shape-round | `` | Corner radius for round shape, for the extra-small size variant. |
| --m3e-button-extra-small-shape-square | `` | Corner radius for square shape, for the extra-small size variant. |
| --m3e-button-extra-small-selected-shape-round | `` | Corner radius when selected (round), for the extra-small size variant. |
| --m3e-button-extra-small-selected-shape-square | `` | Corner radius when selected (square), for the extra-small size variant. |
| --m3e-button-extra-small-shape-pressed-morph | `` | Corner radius when pressed, for the extra-small size variant. |
| --m3e-button-extra-small-leading-space | `` | Space before icon or label, for the extra-small size variant. |
| --m3e-button-extra-small-trailing-space | `` | Space after icon or label, for the extra-small size variant. |
| --m3e-button-extra-small-icon-label-space | `` | Space between icon and label, for the extra-small size variant. |
| --m3e-button-small-container-height | `` | Height of the button container, for the small size variant. |
| --m3e-button-small-outline-thickness | `` | Thickness of the button outline, for the small size variant. |
| --m3e-button-small-label-text-font-size | `` | Font size for the label text, for the small size variant. |
| --m3e-button-small-label-text-font-weight | `` | Font weight for the label text, for the small size variant. |
| --m3e-button-small-label-text-line-height | `` | Line height for the label text, for the small size variant. |
| --m3e-button-small-label-text-tracking | `` | Letter tracking for the label text, for the small size variant. |
| --m3e-button-small-icon-size | `` | Size of the icon, for the small size variant. |
| --m3e-button-small-shape-round | `` | Corner radius for round shape, for the small size variant. |
| --m3e-button-small-shape-square | `` | Corner radius for square shape, for the small size variant. |
| --m3e-button-small-selected-shape-round | `` | Corner radius when selected (round), for the small size variant. |
| --m3e-button-small-selected-shape-square | `` | Corner radius when selected (square), for the small size variant. |
| --m3e-button-small-shape-pressed-morph | `` | Corner radius when pressed, for the small size variant. |
| --m3e-button-small-leading-space | `` | Space before icon or label, for the small size variant. |
| --m3e-button-small-trailing-space | `` | Space after icon or label, for the small size variant. |
| --m3e-button-small-icon-label-space | `` | Space between icon and label, for the small size variant. |
| --m3e-button-medium-container-height | `` | Height of the button container, for the medium size variant. |
| --m3e-button-medium-outline-thickness | `` | Thickness of the button outline, for the medium size variant. |
| --m3e-button-medium-label-text-font-size | `` | Font size for the label text, for the medium size variant. |
| --m3e-button-medium-label-text-font-weight | `` | Font weight for the label text, for the medium size variant. |
| --m3e-button-medium-label-text-line-height | `` | Line height for the label text, for the medium size variant. |
| --m3e-button-medium-label-text-tracking | `` | Letter tracking for the label text, for the medium size variant. |
| --m3e-button-medium-icon-size | `` | Size of the icon, for the medium size variant. |
| --m3e-button-medium-shape-round | `` | Corner radius for round shape, for the medium size variant. |
| --m3e-button-medium-shape-square | `` | Corner radius for square shape, for the medium size variant. |
| --m3e-button-medium-selected-shape-round | `` | Corner radius when selected (round), for the medium size variant. |
| --m3e-button-medium-selected-shape-square | `` | Corner radius when selected (square), for the medium size variant. |
| --m3e-button-medium-shape-pressed-morph | `` | Corner radius when pressed, for the medium size variant. |
| --m3e-button-medium-leading-space | `` | Space before icon or label, for the medium size variant. |
| --m3e-button-medium-trailing-space | `` | Space after icon or label, for the medium size variant. |
| --m3e-button-medium-icon-label-space | `` | Space between icon and label, for the medium size variant. |
| --m3e-button-large-container-height | `` | Height of the button container, for the large size variant. |
| --m3e-button-large-outline-thickness | `` | Thickness of the button outline, for the large size variant. |
| --m3e-button-large-label-text-font-size | `` | Font size for the label text, for the large size variant. |
| --m3e-button-large-label-text-font-weight | `` | Font weight for the label text, for the large size variant. |
| --m3e-button-large-label-text-line-height | `` | Line height for the label text, for the large size variant. |
| --m3e-button-large-label-text-tracking | `` | Letter tracking for the label text, for the large size variant. |
| --m3e-button-large-icon-size | `` | Size of the icon, for the large size variant. |
| --m3e-button-large-shape-round | `` | Corner radius for round shape, for the large size variant. |
| --m3e-button-large-shape-square | `` | Corner radius for square shape, for the large size variant. |
| --m3e-button-large-selected-shape-round | `` | Corner radius when selected (round), for the large size variant. |
| --m3e-button-large-selected-shape-square | `` | Corner radius when selected (square), for the large size variant. |
| --m3e-button-large-shape-pressed-morph | `` | Corner radius when pressed, for the large size variant. |
| --m3e-button-large-leading-space | `` | Space before icon or label, for the large size variant. |
| --m3e-button-large-trailing-space | `` | Space after icon or label, for the large size variant. |
| --m3e-button-large-icon-label-space | `` | Space between icon and label, for the large size variant. |
| --m3e-button-extra-large-container-height | `` | Height of the button container, for the extra-large size variant. |
| --m3e-button-extra-large-outline-thickness | `` | Thickness of the button outline, for the extra-large size variant. |
| --m3e-button-extra-large-label-text-font-size | `` | Font size for the label text, for the extra-large size variant. |
| --m3e-button-extra-large-label-text-font-weight | `` | Font weight for the label text, for the extra-large size variant. |
| --m3e-button-extra-large-label-text-line-height | `` | Line height for the label text, for the extra-large size variant. |
| --m3e-button-extra-large-label-text-tracking | `` | Letter tracking for the label text, for the extra-large size variant. |
| --m3e-button-extra-large-icon-size | `` | Size of the icon, for the extra-large size variant. |
| --m3e-button-extra-large-shape-round | `` | Corner radius for round shape, for the extra-large size variant. |
| --m3e-button-extra-large-shape-square | `` | Corner radius for square shape, for the extra-large size variant. |
| --m3e-button-extra-large-selected-shape-round | `` | Corner radius when selected (round), for the extra-large size variant. |
| --m3e-button-extra-large-selected-shape-square | `` | Corner radius when selected (square), for the extra-large size variant. |
| --m3e-button-extra-large-shape-pressed-morph | `` | Corner radius when pressed, for the extra-large size variant. |
| --m3e-button-extra-large-leading-space | `` | Space before icon or label, for the extra-large size variant. |
| --m3e-button-extra-large-trailing-space | `` | Space after icon or label, for the extra-large size variant. |
| --m3e-button-extra-large-icon-label-space | `` | Space between icon and label, for the extra-large size variant. |
| --m3e-button-outline-color | `` | Outline color, for all variants. |
| --m3e-button-disabled-outline-color | `` | Disabled outline color, for all variants. |
| --m3e-button-hover-outline-color | `` | Hover outline color, for all variants. |
| --m3e-button-focus-outline-color | `` | Focus outline color, for all variants. |
| --m3e-button-pressed-outline-color | `` | Pressed outline color, for all variants. |
| --m3e-button-container-color | `` | Container background color, for all variants. |
| --m3e-button-container-elevation | `` | Elevation, for all variants. |
| --m3e-button-unselected-container-color | `` | Unselected container color, for all variants. |
| --m3e-button-selected-container-color | `` | Selected container color, for all variants. |
| --m3e-button-disabled-container-elevation | `` | Disabled elevation, for all variants. |
| --m3e-button-hover-container-elevation | `` | Hover elevation, for all variants. |
| --m3e-button-focus-container-elevation | `` | Focus elevation, for all variants. |
| --m3e-button-pressed-container-elevation | `` | Pressed elevation, for all variants. |
| --m3e-button-label-text-color | `` | Label color, for all variants. |
| --m3e-button-icon-color | `` | Icon color, for all variants. |
| --m3e-button-unselected-label-text-color | `` | Unselected label color, for all variants. |
| --m3e-button-unselected-icon-color | `` | Unselected icon color, for all variants. |
| --m3e-button-selected-label-text-color | `` | Selected label color, for all variants. |
| --m3e-button-selected-icon-color | `` | Selected icon color, for all variants. |
| --m3e-button-disabled-container-color | `` | Disabled container color, for all variants. |
| --m3e-button-disabled-container-opacity | `` | Disabled container opacity, for all variants. |
| --m3e-button-disabled-icon-color | `` | Disabled icon color, for all variants. |
| --m3e-button-disabled-icon-opacity | `` | Disabled icon opacity, for all variants. |
| --m3e-button-disabled-label-text-color | `` | Disabled label color, for all variants. |
| --m3e-button-disabled-label-text-opacity | `` | Disabled label opacity, for all variants. |
| --m3e-button-hover-icon-color | `` | Hover icon color, for all variants. |
| --m3e-button-hover-label-text-color | `` | Hover label color, for all variants. |
| --m3e-button-hover-state-layer-color | `` | Hover state layer color, for all variants. |
| --m3e-button-hover-state-layer-opacity | `` | Hover state layer opacity, for all variants. |
| --m3e-button-hover-unselected-icon-color | `` | Hover unselected icon color, for all variants. |
| --m3e-button-hover-unselected-label-text-color | `` | Hover unselected label color, for all variants. |
| --m3e-button-hover-unselected-state-layer-color | `` | Hover unselected state layer color, for all variants. |
| --m3e-button-hover-selected-icon-color | `` | Hover selected icon color, for all variants. |
| --m3e-button-hover-selected-label-text-color | `` | Hover selected label color, for all variants. |
| --m3e-button-hover-selected-state-layer-color | `` | Hover selected state layer color, for all variants. |
| --m3e-button-focus-icon-color | `` | Focus icon color, for all variants. |
| --m3e-button-focus-label-text-color | `` | Focus label color, for all variants. |
| --m3e-button-focus-state-layer-color | `` | Focus state layer color, for all variants. |
| --m3e-button-focus-state-layer-opacity | `` | Focus state layer opacity, for all variants. |
| --m3e-button-focus-unselected-icon-color | `` | Focus unselected icon color, for all variants. |
| --m3e-button-focus-unselected-label-text-color | `` | Focus unselected label color, for all variants. |
| --m3e-button-focus-unselected-state-layer-color | `` | Focus unselected state layer color, for all variants. |
| --m3e-button-focus-selected-icon-color | `` | Focus selected icon color, for all variants. |
| --m3e-button-focus-selected-label-text-color | `` | Focus selected label color, for all variants. |
| --m3e-button-focus-selected-state-layer-color | `` | Focus selected state layer color, for all variants. |
| --m3e-button-pressed-icon-color | `` | Pressed icon color, for all variants. |
| --m3e-button-pressed-label-text-color | `` | Pressed label color, for all variants. |
| --m3e-button-pressed-state-layer-color | `` | Pressed state layer color, for all variants. |
| --m3e-button-pressed-state-layer-opacity | `` | Pressed state layer opacity, for all variants. |
| --m3e-button-pressed-unselected-icon-color | `` | Pressed unselected icon color, for all variants. |
| --m3e-button-pressed-unselected-label-text-color | `` | Pressed unselected label color, for all variants. |
| --m3e-button-pressed-unselected-state-layer-color | `` | Pressed unselected state layer color, for all variants. |
| --m3e-button-pressed-selected-icon-color | `` | Pressed selected icon color, for all variants. |
| --m3e-button-pressed-selected-label-text-color | `` | Pressed selected label color, for all variants. |
| --m3e-button-pressed-selected-state-layer-color | `` | Pressed selected state layer color, for all variants. |
| --m3e-elevated-button-label-text-color | `` | Label color, for the elevated variant. |
| --m3e-elevated-button-icon-color | `` | Icon color, for the elevated variant. |
| --m3e-elevated-button-container-color | `` | Container background color, for the elevated variant. |
| --m3e-elevated-button-container-elevation | `` | Elevation, for the elevated variant. |
| --m3e-elevated-button-unselected-label-text-color | `` | Unselected label color, for the elevated variant. |
| --m3e-elevated-button-unselected-icon-color | `` | Unselected icon color, for the elevated variant. |
| --m3e-elevated-button-unselected-container-color | `` | Unselected container color, for the elevated variant. |
| --m3e-elevated-button-selected-label-text-color | `` | Selected label color, for the elevated variant. |
| --m3e-elevated-button-selected-icon-color | `` | Selected icon color, for the elevated variant. |
| --m3e-elevated-button-selected-container-color | `` | Selected container color, for the elevated variant. |
| --m3e-elevated-button-disabled-container-color | `` | Disabled container color, for the elevated variant. |
| --m3e-elevated-button-disabled-container-opacity | `` | Disabled container opacity, for the elevated variant. |
| --m3e-elevated-button-disabled-icon-color | `` | Disabled icon color, for the elevated variant. |
| --m3e-elevated-button-disabled-icon-opacity | `` | Disabled icon opacity, for the elevated variant. |
| --m3e-elevated-button-disabled-label-text-color | `` | Disabled label color, for the elevated variant. |
| --m3e-elevated-button-disabled-label-text-opacity | `` | Disabled label opacity, for the elevated variant. |
| --m3e-elevated-button-disabled-container-elevation | `` | Disabled elevation, for the elevated variant. |
| --m3e-elevated-button-hover-icon-color | `` | Hover icon color, for the elevated variant. |
| --m3e-elevated-button-hover-label-text-color | `` | Hover label color, for the elevated variant. |
| --m3e-elevated-button-hover-state-layer-color | `` | Hover state layer color, for the elevated variant. |
| --m3e-elevated-button-hover-state-layer-opacity | `` | Hover state layer opacity, for the elevated variant. |
| --m3e-elevated-button-hover-container-elevation | `` | Hover elevation, for the elevated variant. |
| --m3e-elevated-button-hover-unselected-icon-color | `` | Hover unselected icon color, for the elevated variant. |
| --m3e-elevated-button-hover-unselected-label-text-color | `` | Hover unselected label color, for the elevated variant. |
| --m3e-elevated-button-hover-unselected-state-layer-color | `` | Hover unselected state layer color, for the elevated variant. |
| --m3e-elevated-button-hover-selected-icon-color | `` | Hover selected icon color, for the elevated variant. |
| --m3e-elevated-button-hover-selected-label-text-color | `` | Hover selected label color, for the elevated variant. |
| --m3e-elevated-button-hover-selected-state-layer-color | `` | Hover selected state layer color, for the elevated variant. |
| --m3e-elevated-button-focus-icon-color | `` | Focus icon color, for the elevated variant. |
| --m3e-elevated-button-focus-label-text-color | `` | Focus label color, for the elevated variant. |
| --m3e-elevated-button-focus-state-layer-color | `` | Focus state layer color, for the elevated variant. |
| --m3e-elevated-button-focus-state-layer-opacity | `` | Focus state layer opacity, for the elevated variant. |
| --m3e-elevated-button-focus-container-elevation | `` | Focus elevation, for the elevated variant. |
| --m3e-elevated-button-focus-unselected-label-text-color | `` | Focus unselected label color, for the elevated variant. |
| --m3e-elevated-button-focus-unselected-icon-color | `` | Focus unselected icon color, for the elevated variant. |
| --m3e-elevated-button-focus-unselected-state-layer-color | `` | Focus unselected state layer color, for the elevated variant. |
| --m3e-elevated-button-focus-selected-icon-color | `` | Focus selected icon color, for the elevated variant. |
| --m3e-elevated-button-focus-selected-label-text-color | `` | Focus selected label color, for the elevated variant. |
| --m3e-elevated-button-focus-selected-state-layer-color | `` | Focus selected state layer color, for the elevated variant. |
| --m3e-elevated-button-pressed-icon-color | `` | Pressed icon color, for the elevated variant. |
| --m3e-elevated-button-pressed-label-text-color | `` | Pressed label color, for the elevated variant. |
| --m3e-elevated-button-pressed-state-layer-color | `` | Pressed state layer color, for the elevated variant. |
| --m3e-elevated-button-pressed-state-layer-opacity | `` | Pressed state layer opacity, for the elevated variant. |
| --m3e-elevated-button-pressed-container-elevation | `` | Pressed elevation, for the elevated variant. |
| --m3e-elevated-button-pressed-unselected-label-text-color | `` | Pressed unselected label color, for the elevated variant. |
| --m3e-elevated-button-pressed-unselected-icon-color | `` | Pressed unselected icon color, for the elevated variant. |
| --m3e-elevated-button-pressed-unselected-state-layer-color | `` | Pressed unselected state layer color, for the elevated variant. |
| --m3e-elevated-button-pressed-selected-icon-color | `` | Pressed selected icon color, for the elevated variant. |
| --m3e-elevated-button-pressed-selected-label-text-color | `` | Pressed selected label color, for the elevated variant. |
| --m3e-elevated-button-pressed-selected-state-layer-color | `` | Pressed selected state layer color, for the elevated variant. |
| --m3e-outlined-button-label-text-color | `` | Label color, for the outlined variant. |
| --m3e-outlined-button-icon-color | `` | Icon color, for the outlined variant. |
| --m3e-outlined-button-outline-color | `` | Outline color, for the outlined variant. |
| --m3e-outlined-button-unselected-label-text-color | `` | Unselected label color, for the outlined variant. |
| --m3e-outlined-button-unselected-icon-color | `` | Unselected icon color, for the outlined variant. |
| --m3e-outlined-button-selected-label-text-color | `` | Selected label color, for the outlined variant. |
| --m3e-outlined-button-selected-icon-color | `` | Selected icon color, for the outlined variant. |
| --m3e-outlined-button-selected-container-color | `` | Selected container color, for the outlined variant. |
| --m3e-outlined-button-disabled-container-color | `` | Disabled container color, for the outlined variant. |
| --m3e-outlined-button-disabled-container-opacity | `` | Disabled container opacity, for the outlined variant. |
| --m3e-outlined-button-disabled-icon-color | `` | Disabled icon color, for the outlined variant. |
| --m3e-outlined-button-disabled-icon-opacity | `` | Disabled icon opacity, for the outlined variant. |
| --m3e-outlined-button-disabled-label-text-color | `` | Disabled label color, for the outlined variant. |
| --m3e-outlined-button-disabled-label-text-opacity | `` | Disabled label opacity, for the outlined variant. |
| --m3e-outlined-button-disabled-outline-color | `` | Disabled outline color, for the outlined variant. |
| --m3e-outlined-button-hover-icon-color | `` | Hover icon color, for the outlined variant. |
| --m3e-outlined-button-hover-label-text-color | `` | Hover label color, for the outlined variant. |
| --m3e-outlined-button-hover-outline-color | `` | Hover outline color, for the outlined variant. |
| --m3e-outlined-button-hover-state-layer-color | `` | Hover state layer color, for the outlined variant. |
| --m3e-outlined-button-hover-state-layer-opacity | `` | Hover state layer opacity, for the outlined variant. |
| --m3e-outlined-button-hover-unselected-icon-color | `` | Hover unselected icon color, for the outlined variant. |
| --m3e-outlined-button-hover-unselected-label-text-color | `` | Hover unselected label color, for the outlined variant. |
| --m3e-outlined-button-hover-unselected-state-layer-color | `` | Hover unselected state layer color, for the outlined variant. |
| --m3e-outlined-button-hover-selected-icon-color | `` | Hover selected icon color, for the outlined variant. |
| --m3e-outlined-button-hover-selected-label-text-color | `` | Hover selected label color, for the outlined variant. |
| --m3e-outlined-button-hover-selected-state-layer-color | `` | Hover selected state layer color, for the outlined variant. |
| --m3e-outlined-button-focus-icon-color | `` | Focus icon color, for the outlined variant. |
| --m3e-outlined-button-focus-label-text-color | `` | Focus label color, for the outlined variant. |
| --m3e-outlined-button-focus-outline-color | `` | Focus outline color, for the outlined variant. |
| --m3e-outlined-button-focus-state-layer-color | `` | Focus state layer color, for the outlined variant. |
| --m3e-outlined-button-focus-state-layer-opacity | `` | Focus state layer opacity, for the outlined variant. |
| --m3e-outlined-button-focus-unselected-icon-color | `` | Focus unselected icon color, for the outlined variant. |
| --m3e-outlined-button-focus-unselected-label-text-color | `` | Focus unselected label color, for the outlined variant. |
| --m3e-outlined-button-focus-unselected-state-layer-color | `` | Focus unselected state layer color, for the outlined variant. |
| --m3e-outlined-button-focus-selected-icon-color | `` | Focus selected icon color, for the outlined variant. |
| --m3e-outlined-button-focus-selected-label-text-color | `` | Focus selected label color, for the outlined variant. |
| --m3e-outlined-button-focus-selected-state-layer-color | `` | Focus selected state layer color, for the outlined variant. |
| --m3e-outlined-button-pressed-icon-color | `` | Pressed icon color, for the outlined variant. |
| --m3e-outlined-button-pressed-label-text-color | `` | Pressed label color, for the outlined variant. |
| --m3e-outlined-button-pressed-outline-color | `` | Pressed outline color, for the outlined variant. |
| --m3e-outlined-button-pressed-state-layer-color | `` | Pressed state layer color, for the outlined variant. |
| --m3e-outlined-button-pressed-state-layer-opacity | `` | Pressed state layer opacity, for the outlined variant. |
| --m3e-outlined-button-pressed-unselected-icon-color | `` | Pressed unselected icon color, for the outlined variant. |
| --m3e-outlined-button-pressed-unselected-label-text-color | `` | Pressed unselected label color, for the outlined variant. |
| --m3e-outlined-button-pressed-unselected-state-layer-color | `` | Pressed unselected state layer color, for the outlined variant. |
| --m3e-outlined-button-pressed-selected-icon-color | `` | Pressed selected icon color, for the outlined variant. |
| --m3e-outlined-button-pressed-selected-label-text-color | `` | Pressed selected label color, for the outlined variant. |
| --m3e-outlined-button-pressed-selected-state-layer-color | `` | Pressed selected state layer color, for the outlined variant. |
| --m3e-filled-button-label-text-color | `` | Label color, for the filled variant. |
| --m3e-filled-button-icon-color | `` | Icon color, for the filled variant. |
| --m3e-filled-button-container-color | `` | Container background color, for the filled variant. |
| --m3e-filled-button-container-elevation | `` | Elevation, for the filled variant. |
| --m3e-filled-button-unselected-label-text-color | `` | Unselected label color, for the filled variant. |
| --m3e-filled-button-unselected-icon-color | `` | Unselected icon color, for the filled variant. |
| --m3e-filled-button-unselected-container-color | `` | Unselected container color, for the filled variant. |
| --m3e-filled-button-selected-label-text-color | `` | Selected label color, for the filled variant. |
| --m3e-filled-button-selected-icon-color | `` | Selected icon color, for the filled variant. |
| --m3e-filled-button-selected-container-color | `` | Selected container color, for the filled variant. |
| --m3e-filled-button-disabled-container-color | `` | Disabled container color, for the filled variant. |
| --m3e-filled-button-disabled-container-opacity | `` | Disabled container opacity, for the filled variant. |
| --m3e-filled-button-disabled-icon-color | `` | Disabled icon color, for the filled variant. |
| --m3e-filled-button-disabled-icon-opacity | `` | Disabled icon opacity, for the filled variant. |
| --m3e-filled-button-disabled-label-text-color | `` | Disabled label color, for the filled variant. |
| --m3e-filled-button-disabled-label-text-opacity | `` | Disabled label opacity, for the filled variant. |
| --m3e-filled-button-disabled-container-elevation | `` | Disabled elevation, for the filled variant. |
| --m3e-filled-button-hover-icon-color | `` | Hover icon color, for the filled variant. |
| --m3e-filled-button-hover-label-text-color | `` | Hover label color, for the filled variant. |
| --m3e-filled-button-hover-state-layer-color | `` | Hover state layer color, for the filled variant. |
| --m3e-filled-button-hover-state-layer-opacity | `` | Hover state layer opacity, for the filled variant. |
| --m3e-filled-button-hover-container-elevation | `` | Hover elevation, for the filled variant. |
| --m3e-filled-button-hover-unselected-icon-color | `` | Hover unselected icon color, for the filled variant. |
| --m3e-filled-button-hover-unselected-label-text-color | `` | Hover unselected label color, for the filled variant. |
| --m3e-filled-button-hover-unselected-state-layer-color | `` | Hover unselected state layer color, for the filled variant. |
| --m3e-filled-button-hover-selected-icon-color | `` | Hover selected icon color, for the filled variant. |
| --m3e-filled-button-hover-selected-label-text-color | `` | Hover selected label color, for the filled variant. |
| --m3e-filled-button-hover-selected-state-layer-color | `` | Hover selected state layer color, for the filled variant. |
| --m3e-filled-button-focus-icon-color | `` | Focus icon color, for the filled variant. |
| --m3e-filled-button-focus-label-text-color | `` | Focus label color, for the filled variant. |
| --m3e-filled-button-focus-state-layer-color | `` | Focus state layer color, for the filled variant. |
| --m3e-filled-button-focus-state-layer-opacity | `` | Focus state layer opacity, for the filled variant. |
| --m3e-filled-button-focus-container-elevation | `` | Focus elevation, for the filled variant. |
| --m3e-filled-button-focus-unselected-icon-color | `` | Focus unselected icon color, for the filled variant. |
| --m3e-filled-button-focus-unselected-label-text-color | `` | Focus unselected label color, for the filled variant. |
| --m3e-filled-button-focus-unselected-state-layer-color | `` | Focus unselected state layer color, for the filled variant. |
| --m3e-filled-button-focus-selected-icon-color | `` | Focus selected icon color, for the filled variant. |
| --m3e-filled-button-focus-selected-label-text-color | `` | Focus selected label color, for the filled variant. |
| --m3e-filled-button-focus-selected-state-layer-color | `` | Focus selected state layer color, for the filled variant. |
| --m3e-filled-button-pressed-icon-color | `` | Pressed icon color, for the filled variant. |
| --m3e-filled-button-pressed-label-text-color | `` | Pressed label color, for the filled variant. |
| --m3e-filled-button-pressed-state-layer-color | `` | Pressed state layer color, for the filled variant. |
| --m3e-filled-button-pressed-state-layer-opacity | `` | Pressed state layer opacity, for the filled variant. |
| --m3e-filled-button-pressed-container-elevation | `` | Pressed elevation, for the filled variant. |
| --m3e-filled-button-pressed-unselected-icon-color | `` | Pressed unselected icon color, for the filled variant. |
| --m3e-filled-button-pressed-unselected-label-text-color | `` | Pressed unselected label color, for the filled variant. |
| --m3e-filled-button-pressed-unselected-state-layer-color | `` | Pressed unselected state layer color, for the filled variant. |
| --m3e-filled-button-pressed-selected-icon-color | `` | Pressed selected icon color, for the filled variant. |
| --m3e-filled-button-pressed-selected-label-text-color | `` | Pressed selected label color, for the filled variant. |
| --m3e-filled-button-pressed-selected-state-layer-color | `` | Pressed selected state layer color, for the filled variant. |
| --m3e-tonal-button-label-text-color | `` | Label color, for the tonal variant. |
| --m3e-tonal-button-icon-color | `` | Icon color, for the tonal variant. |
| --m3e-tonal-button-container-color | `` | Container background color, for the tonal variant. |
| --m3e-tonal-button-container-elevation | `` | Elevation, for the tonal variant. |
| --m3e-tonal-button-unselected-label-text-color | `` | Unselected label color, for the tonal variant. |
| --m3e-tonal-button-unselected-icon-color | `` | Unselected icon color, for the tonal variant. |
| --m3e-tonal-button-unselected-container-color | `` | Unselected container color, for the tonal variant. |
| --m3e-tonal-button-selected-label-text-color | `` | Selected label color, for the tonal variant. |
| --m3e-tonal-button-selected-icon-color | `` | Selected icon color, for the tonal variant. |
| --m3e-tonal-button-selected-container-color | `` | Selected container color, for the tonal variant. |
| --m3e-tonal-button-disabled-container-color | `` | Disabled container color, for the tonal variant. |
| --m3e-tonal-button-disabled-container-opacity | `` | Disabled container opacity, for the tonal variant. |
| --m3e-tonal-button-disabled-icon-color | `` | Disabled icon color, for the tonal variant. |
| --m3e-tonal-button-disabled-icon-opacity | `` | Disabled icon opacity, for the tonal variant. |
| --m3e-tonal-button-disabled-label-text-color | `` | Disabled label color, for the tonal variant. |
| --m3e-tonal-button-disabled-label-text-opacity | `` | Disabled label opacity, for the tonal variant. |
| --m3e-tonal-button-disabled-container-elevation | `` | Disabled elevation, for the tonal variant. |
| --m3e-tonal-button-hover-icon-color | `` | Hover icon color, for the tonal variant. |
| --m3e-tonal-button-hover-label-text-color | `` | Hover label color, for the tonal variant. |
| --m3e-tonal-button-hover-state-layer-color | `` | Hover state layer color, for the tonal variant. |
| --m3e-tonal-button-hover-state-layer-opacity | `` | Hover state layer opacity, for the tonal variant. |
| --m3e-tonal-button-hover-container-elevation | `` | Hover elevation, for the tonal variant. |
| --m3e-tonal-button-hover-unselected-icon-color | `` | Hover unselected icon color, for the tonal variant. |
| --m3e-tonal-button-hover-unselected-label-text-color | `` | Hover unselected label color, for the tonal variant. |
| --m3e-tonal-button-hover-unselected-state-layer-color | `` | Hover unselected state layer color, for the tonal variant. |
| --m3e-tonal-button-hover-selected-icon-color | `` | Hover selected icon color, for the tonal variant. |
| --m3e-tonal-button-hover-selected-label-text-color | `` | Hover selected label color, for the tonal variant. |
| --m3e-tonal-button-hover-selected-state-layer-color | `` | Hover selected state layer color, for the tonal variant. |
| --m3e-tonal-button-focus-icon-color | `` | Focus icon color, for the tonal variant. |
| --m3e-tonal-button-focus-label-text-color | `` | Focus label color, for the tonal variant. |
| --m3e-tonal-button-focus-state-layer-color | `` | Focus state layer color, for the tonal variant. |
| --m3e-tonal-button-focus-state-layer-opacity | `` | Focus state layer opacity, for the tonal variant. |
| --m3e-tonal-button-focus-container-elevation | `` | Focus elevation, for the tonal variant. |
| --m3e-tonal-button-focus-unselected-icon-color | `` | Focus unselected icon color, for the tonal variant. |
| --m3e-tonal-button-focus-unselected-label-text-color | `` | Focus unselected label color, for the tonal variant. |
| --m3e-tonal-button-focus-unselected-state-layer-color | `` | Focus unselected state layer color, for the tonal variant. |
| --m3e-tonal-button-focus-selected-icon-color | `` | Focus selected icon color, for the tonal variant. |
| --m3e-tonal-button-focus-selected-label-text-color | `` | Focus selected label color, for the tonal variant. |
| --m3e-tonal-button-focus-selected-state-layer-color | `` | Focus selected state layer color, for the tonal variant. |
| --m3e-tonal-button-pressed-icon-color | `` | Pressed icon color, for the tonal variant. |
| --m3e-tonal-button-pressed-label-text-color | `` | Pressed label color, for the tonal variant. |
| --m3e-tonal-button-pressed-state-layer-color | `` | Pressed state layer color, for the tonal variant. |
| --m3e-tonal-button-pressed-state-layer-opacity | `` | Pressed state layer opacity, for the tonal variant. |
| --m3e-tonal-button-pressed-container-elevation | `` | Pressed elevation, for the tonal variant. |
| --m3e-tonal-button-pressed-unselected-icon-color | `` | Pressed unselected icon color, for the tonal variant. |
| --m3e-tonal-button-pressed-unselected-label-text-color | `` | Pressed unselected label color, for the tonal variant. |
| --m3e-tonal-button-pressed-unselected-state-layer-color | `` | Pressed unselected state layer color, for the tonal variant. |
| --m3e-tonal-button-pressed-selected-icon-color | `` | Pressed selected icon color, for the tonal variant. |
| --m3e-tonal-button-pressed-selected-label-text-color | `` | Pressed selected label color, for the tonal variant. |
| --m3e-tonal-button-pressed-selected-state-layer-color | `` | Pressed selected state layer color, for the tonal variant. |
| --m3e-text-button-label-text-color | `` | Label color, for the text variant. |
| --m3e-text-button-icon-color | `` | Icon color, for the text variant. |
| --m3e-text-button-unselected-label-text-color | `` | Unselected label color, for the text variant. |
| --m3e-text-button-unselected-icon-color | `` | Unselected icon color, for the text variant. |
| --m3e-text-button-selected-label-text-color | `` | Selected label color, for the text variant. |
| --m3e-text-button-selected-icon-color | `` | Selected icon color, for the text variant. |
| --m3e-text-button-disabled-container-color | `` | Disabled container color, for the text variant. |
| --m3e-text-button-disabled-container-opacity | `` | Disabled container opacity, for the text variant. |
| --m3e-text-button-disabled-icon-color | `` | Disabled icon color, for the text variant. |
| --m3e-text-button-disabled-icon-opacity | `` | Disabled icon opacity, for the text variant. |
| --m3e-text-button-disabled-label-text-color | `` | Disabled label color, for the text variant. |
| --m3e-text-button-disabled-label-text-opacity | `` | Disabled label opacity, for the text variant. |
| --m3e-text-button-hover-icon-color | `` | Hover icon color, for the text variant. |
| --m3e-text-button-hover-label-text-color | `` | Hover label color, for the text variant. |
| --m3e-text-button-hover-state-layer-color | `` | Hover state layer color, for the text variant. |
| --m3e-text-button-hover-state-layer-opacity | `` | Hover state layer opacity, for the text variant. |
| --m3e-text-button-hover-unselected-icon-color | `` | Hover unselected icon color, for the text variant. |
| --m3e-text-button-hover-unselected-label-text-color | `` | Hover unselected label color, for the text variant. |
| --m3e-text-button-hover-unselected-state-layer-color | `` | Hover unselected state layer color, for the text variant. |
| --m3e-text-button-hover-selected-icon-color | `` | Hover selected icon color, for the text variant. |
| --m3e-text-button-hover-selected-label-text-color | `` | Hover selected label color, for the text variant. |
| --m3e-text-button-hover-selected-state-layer-color | `` | Hover selected state layer color, for the text variant. |
| --m3e-text-button-focus-icon-color | `` | Focus icon color, for the text variant. |
| --m3e-text-button-focus-label-text-color | `` | Focus label color, for the text variant. |
| --m3e-text-button-focus-state-layer-color | `` | Focus state layer color, for the text variant. |
| --m3e-text-button-focus-state-layer-opacity | `` | Focus state layer opacity, for the text variant. |
| --m3e-text-button-focus-unselected-icon-color | `` | Focus unselected icon color, for the text variant. |
| --m3e-text-button-focus-unselected-label-text-color | `` | Focus unselected label color, for the text variant. |
| --m3e-text-button-focus-unselected-state-layer-color | `` | Focus unselected state layer color, for the text variant. |
| --m3e-text-button-focus-selected-icon-color | `` | Focus selected icon color, for the text variant. |
| --m3e-text-button-focus-selected-label-text-color | `` | Focus selected label color, for the text variant. |
| --m3e-text-button-focus-selected-state-layer-color | `` | Focus selected state layer color, for the text variant. |
| --m3e-text-button-pressed-icon-color | `` | Pressed icon color, for the text variant. |
| --m3e-text-button-pressed-label-text-color | `` | Pressed label color, for the text variant. |
| --m3e-text-button-pressed-state-layer-color | `` | Pressed state layer color, for the text variant. |
| --m3e-text-button-pressed-state-layer-opacity | `` | Pressed state layer opacity, for the text variant. |
| --m3e-text-button-pressed-unselected-icon-color | `` | Pressed unselected icon color, for the text variant. |
| --m3e-text-button-pressed-unselected-label-text-color | `` | Pressed unselected label color, for the text variant. |
| --m3e-text-button-pressed-unselected-state-layer-color | `` | Pressed unselected state layer color, for the text variant. |
| --m3e-text-button-pressed-selected-icon-color | `` | Pressed selected icon color, for the text variant. |
| --m3e-text-button-pressed-selected-label-text-color | `` | Pressed selected label color, for the text variant. |
| --m3e-text-button-pressed-selected-state-layer-color | `` | Pressed selected state layer color, for the text variant. |



---

## Calendar


The m3e-calendar component provides structured navigation and selection across month, year, and
        multi-year views. It supports single-date and range selection, applies disabled rules including minimum,
        maximum, and blackout constraints, and provides styling hooks for special date states.

```javascript
import "@m3e/web/calendar";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Date string handling

Different browsers interpret date strings in inconsistent ways, especially when the string resembles an ISO date
        but does not include a time or timezone. To ensure predictable behavior across environments,
        m3e-calendar uses a consistent, standards-aligned parsing model instead of relying on the browser's
        built-in Date.parse() rules.

When m3e-calendar receives a date string, it automatically detects whether the value matches one of
        the ISO-8601 formats that can be parsed safely and unambiguously:

Strings in these formats are converted into local Date objects without unexpected timezone shifts.
        This prevents issues such as date-only values drifting into the previous or next day when interpreted as UTC. If
        a string does not follow one of these ISO-compatible patterns, parsing may be ambiguous or unsupported. For the
        most reliable results, use one of the formats above.

#### Date selection

Set the date attribute to define the currently selected date. Listen for the
        change event to respond when the user selects a new one.

```html
<m3e-calendar id="calendar" date="2026-01-01"></m3e-calendar>
<div id="selected-date"></div>
```

```javascript
const calendar = document.querySelector("#calendar");
const selectedDate = document.querySelector("#selected-date");
selectedDate.textContent = "Selected Date:" + toLocaleDateString(calendar.date);
calendar.addEventListener("change", () => {
  selectedDate.textContent = "Selected Date:" + toLocaleDateString(calendar.date);
});
```

#### Start date

By default, a calendar opens to the selected date, or to today if no date is set. You can override this by using
        the start-at attribute to specify the date that m3e-calendar should initially display.

```html
<m3e-calendar start-at="2026-01-01"></m3e-calendar>
```

#### Start view

The start-view attribute can be used to set the view that will show up when the calendar first
        opens. It can be set to month, year, or multi-year; by default it will
        open to month view.

```html
<m3e-calendar start-view="multi-year"></m3e-calendar>
```

#### Date ranges

To select a range of dates instead of a single date, use the
        range-start and range-end attributes. Setting range-start puts the
        calendar into range-selection mode. When the user selects a date after the current range-start,
        both date and range-end are updated to that value. If the user selects a date before
        the current range-start, the range is reset and both date and
        range-start are set to the newly selected date.

```html
<m3e-calendar range-start="2026-01-01" range-end="2026-01-09" start-at="2026-01-01"></m3e-calendar>
```

#### Min and max dates

Use the min-date and max-date to disable all dates on the calendar before or after the
        respective values and prevent the user from advancing the calendar past the month or year (depending on current
        view) containing the minimum or maximum date.

```html
<m3e-calendar start-at="2026-04-01" min-date="2026-01-01" max-date="2026-04-30"></m3e-calendar>
```

#### Blackout dates

Use the blackoutDates property to specify a function used to determine whether a date is disabled
        and cannot be selected by the user.

```html
<m3e-calendar id="blackout-dates"></m3e-calendar>
```

```html
document.querySelector("#blackout-dates").blackoutDates = (date) => isWeekend(date);
```

#### Special dates

Use the specialDates property to specify a function used to determine whether a date has a
        highlighted look and feel. You can use the --m3e-calendar-item-special-container-color,
        --m3e-calendar-item-special-color, --m3e-calendar-item-special-ripple-color,
        --m3e-calendar-item-special-hover-color, and
        --m3e-calendar-item-special-focus-color CSS properties to style special dates.

```html
<m3e-calendar id="special-dates" start-at="2026-04-01"></m3e-calendar>
```

```html
document.querySelector("#special-dates").specialDates = (date) => isHoliday(date);
```

### Internationalization

m3e-calendar uses the Gregorian calendar, and all date formatting is handled by the browser's
        Intl APIs based on the active locale.

### Accessibility

The calendar is fully accessible and exposes clear semantics for assistive technologies. The header contains
        navigation controls, each with an accessible label that can be customized through attributes. The calendar grid
        is implemented using role="grid", with each date cell using role="gridcell" and
        containing a focusable element with role="button". Selected dates and range boundaries are
        indicated using aria-pressed, while today's date is marked with aria-current="date".
        Each cell includes a visually hidden, locale-aware full date string for screen readers, while the visible text
        shows only the day number. Day-of-week headers use abbreviated labels but include visually hidden full names
        (such as “Monday”) to ensure clear, unambiguous announcements.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/calendar.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js"
      "@m3e/web/core/anchoring": "/node_modules/@m3e/web/dist/core-anchoring.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js",
      "@m3e/web/core/platform": "/node_modules/@m3e/web/dist/core-platform.js"
      "@m3e/web/button": "/node_modules/@m3e/web/dist/button.js",
      "@m3e/web/icon-button": "/node_modules/@m3e/web/dist/icon-button.js",
      "@m3e/web/tooltip": "/node_modules/@m3e/web/dist/tooltip.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #transitionComplete |  | `Promise<void> | undefined` | `` |  |
| _today |  | `` | `new Date()` |  |
| _activeView |  | `CalendarView` | `"month"` |  |
| _activeDate |  | `Date` | `new Date()` |  |
| _view |  | `CalendarViewElementBase | undefined` | `` |  |
| _body |  | `HTMLElement` | `` |  |
| startView | start-view | `CalendarView` | `"month"` | The initial view used to select a date. |
| date | date | `Date | null` | `null` | The selected date. |
| startAt | start-at | `Date | null` | `null` | A date specifying the period (month or year) to start the calendar in. |
| minDate | min-date | `Date | null` | `null` | The minimum date that can be selected. |
| maxDate | max-date | `Date | null` | `null` | The maximum date that can be selected. |
| rangeStart | range-start | `Date | null` | `null` | Start of a date range. |
| rangeEnd | range-end | `Date | null` | `null` | End of a date range. |
| blackoutDates |  | `((date: Date) => boolean) | null` | `null` | A function used to determine whether a date cannot be selected. |
| specialDates |  | `((date: Date) => boolean) | null` | `null` | A function used to determine whether a date is special. |
| previousMonthLabel | previous-month-label | `string` | `"Previous month"` | The accessible label given to the button used to move to the previous month. |
| previousYearLabel | previous-year-label | `string` | `"Previous year"` | The accessible label given to the button used to move to the previous year. |
| previousMultiYearLabel | previous-multi-year-label | `string` | `"Previous 24 years"` | The accessible label given to the button used to move to the previous 24 years. |
| nextMonthLabel | next-month-label | `string` | `"Next month"` | The accessible label given to the button used to move to the next month. |
| nextYearLabel | next-year-label | `string` | `"Next year"` | The accessible label given to the button used to move to the next year. |
| nextMultiYearLabel | next-multi-year-label | `string` | `"Next 24 years"` | The accessible label given to the button used to move to the next 24 years. |
| periodLabel |  | `string` | `` | The label to present for the current period. |
| canMovePreviousPeriod |  | `boolean` | `` | Whether the calendar can move to the previous period. |
| canMoveNextPeriod |  | `boolean` | `` | Whether the calendar can move to the next period. |

#### Slots

| Name | Description |
| --- | --- |
| header | Renders the header of the calendar. |

#### Events

| Name | Description |
| --- | --- |
| change | Emitted when the selected date changes. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-calendar-container-color | `` | Background color of the container surface. |
| --m3e-calendar-container-elevation | `` | Elevation shadow applied to the container surface. |
| --m3e-calendar-container-shape | `` | Corner radius of the container surface. |
| --m3e-calendar-padding | `` | Padding applied to the calendar header and body. |
| --m3e-calendar-period-button-text-color | `` | Text color used for the period‑navigation buttons in the header. |
| --m3e-calendar-weekday-font-size | `` | Font size of weekday labels in month view. |
| --m3e-calendar-weekday-font-weight | `` | Font weight of weekday labels in month view. |
| --m3e-calendar-weekday-line-height | `` | Line height of weekday labels in month view. |
| --m3e-calendar-weekday-tracking | `` | Letter spacing of weekday labels in month view. |
| --m3e-calendar-weekday-color | `` | Text color for weekday labels in month view. |
| --m3e-calendar-date-font-size | `` | Font size of date cells in month view. |
| --m3e-calendar-date-font-weight | `` | Font weight of date cells in month view. |
| --m3e-calendar-date-line-height | `` | Line height of date cells in month view. |
| --m3e-calendar-date-tracking | `` | Letter spacing of date cells in month view. |
| --m3e-calendar-item-font-size | `` | Font size of items in year and multi‑year views. |
| --m3e-calendar-item-font-weight | `` | Font weight of items in year and multi‑year views. |
| --m3e-calendar-item-line-height | `` | Line height of items in year and multi‑year views. |
| --m3e-calendar-item-tracking | `` | Letter spacing of items in year and multi‑year views. |
| --m3e-calendar-item-color | `` | Text color for date items. |
| --m3e-calendar-item-selected-color | `` | Text color for selected date items. |
| --m3e-calendar-item-selected-container-color | `` | Background color for selected date items. |
| --m3e-calendar-item-selected-ripple-color | `` | Ripple color used when interacting with selected date items. |
| --m3e-calendar-item-selected-hover-color | `` | Hover color used when interacting with selected date items. |
| --m3e-calendar-item-selected-focus-color | `` | Focus color used when interacting with selected date items. |
| --m3e-calendar-item-current-outline-thickness | `` | Outline thickness used to indicate the current date. |
| --m3e-calendar-item-current-outline-color | `` | Outline color used to indicate the current date. |
| --m3e-calendar-item-special-color | `` | Text color for dates marked as special. |
| --m3e-calendar-item-special-container-color | `` | Background color for dates marked as special. |
| --m3e-calendar-item-special-ripple-color | `` | Ripple color used when interacting with dates marked as special. |
| --m3e-calendar-item-special-hover-color | `` | Hover color used when interacting with dates marked as special. |
| --m3e-calendar-item-special-focus-color | `` | Focus color used when interacting with dates marked as special. |
| --m3e-calendar-range-container-color | `` | Background color applied to the selected date range. |
| --m3e-calendar-range-color | `` | Text color for dates within a selected range. |
| --m3e-calendar-item-disabled-color | `` | Color used for disabled date items. |
| --m3e-calendar-item-disabled-color-opacity | `` | Opacity applied to the disabled item color. |
| --m3e-calendar-slide-animation-duration | `` | Duration of slide transitions between calendar views. |



---

## Card


The m3e-card component is a flexible, expressive container for presenting a unified subject—text,
        media, and actions—on a visually distinct surface.

```javascript
import "@m3e/web/card";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Anatomy

The m3e-card component provides a modular layout for structured content blocks. It exposes the
        following named slots:

```html
<m3e-card>
  <m3e-heading slot="header" variant="display" size="small">Card Header</m3e-heading>
  <div slot="content">Card Content</div>
  <div slot="actions">
    <m3e-button variant="filled">Action</m3e-button>
  </div>
  <div slot="footer">Card Footer</div>
</m3e-card>
```

You can change the horizontal alignment of the actions slot by adding an end attribute
        to the slotted element.

```html
<m3e-card>
  <m3e-heading slot="header" variant="display" size="small">Card Header</m3e-heading>
  <div slot="content">Card Content</div>
  <div slot="actions" end>
    <m3e-button variant="filled">Action</m3e-button>
  </div>
</m3e-card>
```

When using the default slot, the m3e-card will not add any padding.

```html
<m3e-card>Card content</m3e-card>
```

#### Variants

There are three card appearance variants: filled (default), outlined, and
        elevated. Use the variant attribute to control a card's appearance.

```html
<m3e-card variant="filled">
  <div slot="content">Filled</div>
</m3e-card>
<!-- Additional variants omitted for brevity -->
```

#### Inline

By default, cards are rendered as block-level elements. Use the inline attribute to make a card
        render inline with surrounding content.

```html
<m3e-card inline>
  <div slot="content">Inline</div>
</m3e-card>
```

#### Orientation

By default, cards are oriented vertically. Use the orientation attribute to change the orientation
        to horizontal or vertically (default).

```html
<m3e-card class="image-card" inline orientation="horizontal">
  <img slot="header" src="[YOUR IMAGE URL HERE]" />
  <div slot="content">Horizontal</div>
</m3e-card>
```

#### Actionable

Use the actionable attribute to configure a card as an actionable surface, allowing users to
        interact with the entire card as a single affordance. This pattern is ideal for navigation, selection, or
        triggering contextual behavior.

```html
<m3e-card variant="filled" actionable>
  <div slot="content">Filled</div>
</m3e-card>
<!-- Additional variants omitted for brevity -->
```

##### Disabling

Use the disabled attribute to disable an actionable card. By default, disabled cards are not
        focusable with the keyboard. You can use the disabled-interactive attribute to support
        focusability of disabled controls
        to increase their discoverability.

```html
<m3e-card variant="filled" actionable disabled>
  <div slot="content">Disabled</div>
</m3e-card>
<br />
<m3e-card variant="filled" actionable disabled-interactive>
  <div slot="content">Disabled Interactive</div>
</m3e-card>
```

##### Links

Actionable cards can also behave like links by specifying a URL using the href attribute. You can
        also specify target, rel and download similar to native anchor tags.

```html
<m3e-card actionable href="https://www.google.com" target="_blank">
  <div slot="content">Google</div>
</m3e-card>
```

### Accessibility

By default, cards are not given an ARIA role, indicating that they are treated as neutral, non-semantic elements
        in the accessibility tree unless explicitly referenced or annotated.

Actionable cards are given ARIA role="button" indicating they are clickable elements that trigger
        actions.

When disabling using either the disabled or disabled-interactive attribute,
        aria-disabled="true" is used to convey to assistive technologies that the actionable card is
        disabled. If disabled using disabled-interactive, tabindex is retained to convey that
        the card continues to be interactive.

When href is specified, the ARIA role link is used instead of button to
        convey the actionable card provides an interactive reference to a resource. In addition, the component presents
        an internal anchor, hidden from assistive technologies, used to invoke native browser features such a context
        menu options and tooltips.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/card.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| _base |  | `HTMLElement | undefined` | `` |  |
| _elevation |  | `M3eElevationElement | undefined` | `` |  |
| _focusRing |  | `M3eFocusRingElement | undefined` | `` |  |
| _stateLayer |  | `M3eStateLayerElement | undefined` | `` |  |
| _ripple |  | `M3eRippleElement | undefined` | `` |  |
| #clickHandler |  | `` | `` |  |
| inline | inline | `boolean` | `false` | Whether to present the card inline with surrounding content. |
| actionable | actionable | `boolean` | `false` | Whether the card is "actionable" and will respond to use interaction. |
| variant | variant | `CardVariant` | `"filled"` | The appearance variant of the card. |
| orientation | orientation | `CardOrientation` | `"vertical"` | The orientation of the card. |
| #keyPressed |  | `boolean` | `false` |  |
| #keyDownHandler |  | `` | `` |  |
| #keyUpHandler |  | `` | `` |  |
| #focusOutHandler |  | `` | `` |  |
| [_clickHandler] |  | `` | `` |  |
| href | href | `string` | `""` | The URL to which the link button points. |
| target | target | `LinkTarget` | `""` | The target of the link button. |
| rel | rel | `string` | `""` | The relationship between the `target` of the link button and the document. |
| download | download | `string | null` | `null` | A value indicating whether the `target` of the link button will be downloaded, optionally specifying the new name of the file. |
| formAssociated |  | `boolean` | `true` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| name | name | `` | `` | The name of the element, submitted as a pair with the element's `value` as part of form data, when the element is used to submit a form. |
| value | value | `` | `` | The value associated with the element's name when it's submitted with form data. |
| type | type | `FormSubmitterType` | `"button"` | The type of the element. |
| [_tabindex] |  | `number` | `0` |  |
| [_suppressedEventHandler] |  | `` | `` |  |
| disabledInteractive | disabled-interactive | `boolean` | `false` | Whether the element is disabled and interactive. |
| disabled | disabled | `boolean` | `false` | Whether the element is disabled. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the content of the card without padding. |
| header | Renders the header of the card. |
| content | Renders the content of the card with padding. |
| actions | Renders the actions of the card. |
| footer | Renders the footer of the card. |

#### Events

| Name | Description |
| --- | --- |
| click | Emitted when the element is clicked. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-card-padding | `` | Internal spacing for all slotted regions |
| --m3e-card-shape | `` | Corner radius of the card container. |
| --m3e-filled-card-text-color | `` | Foreground color for text content in filled cards. |
| --m3e-filled-card-container-color | `` | Background color of the filled card container. |
| --m3e-filled-card-container-elevation | `` | Elevation level for filled card container. |
| --m3e-filled-card-disabled-text-color | `` | Text color when filled card is disabled. |
| --m3e-filled-card-disabled-text-opacity | `` | Opacity applied to text when disabled. |
| --m3e-filled-card-disabled-container-color | `` | Background color when disabled. |
| --m3e-filled-card-disabled-container-elevation | `` | Elevation level when disabled. |
| --m3e-filled-card-disabled-container-elevation-color | `` | Shadow color when disabled. |
| --m3e-filled-card-disabled-container-elevation-opacity | `` | Shadow opacity when disabled. |
| --m3e-filled-card-disabled-container-opacity | `` | Overall container opacity when disabled. |
| --m3e-filled-card-hover-text-color | `` | Text color on hover. |
| --m3e-filled-card-hover-state-layer-color | `` | State layer color on hover. |
| --m3e-filled-card-hover-state-layer-opacity | `` | State layer opacity on hover. |
| --m3e-filled-card-hover-container-elevation | `` | Elevation level on hover. |
| --m3e-filled-card-focus-text-color | `` | Text color on focus. |
| --m3e-filled-card-focus-state-layer-color | `` | State layer color on focus. |
| --m3e-filled-card-focus-state-layer-opacity | `` | State layer opacity on focus. |
| --m3e-filled-card-focus-container-elevation | `` | Elevation level on focus. |
| --m3e-filled-card-pressed-text-color | `` | Text color on press. |
| --m3e-filled-card-pressed-state-layer-color | `` | State layer color on press. |
| --m3e-filled-card-pressed-state-layer-opacity | `` | State layer opacity on press. |
| --m3e-filled-card-pressed-container-elevation | `` | Elevation level on press. |
| --m3e-elevated-card-text-color | `` | Foreground color for text content in elevated cards. |
| --m3e-elevated-card-container-color | `` | Background color of the elevated card container. |
| --m3e-elevated-card-container-elevation | `` | Elevation level for elevated card container. |
| --m3e-elevated-card-disabled-text-color | `` | Text color when elevated card is disabled. |
| --m3e-elevated-card-disabled-text-opacity | `` | Opacity applied to text when disabled. |
| --m3e-elevated-card-disabled-container-color | `` | Background color when disabled. |
| --m3e-elevated-card-disabled-container-elevation | `` | Elevation level when disabled. |
| --m3e-elevated-card-disabled-container-elevation-color | `` | Shadow color when disabled. |
| --m3e-elevated-card-disabled-container-elevation-opacity | `` | Shadow opacity when disabled. |
| --m3e-elevated-card-disabled-container-opacity | `` | Overall container opacity when disabled. |
| --m3e-elevated-card-hover-text-color | `` | Text color on hover. |
| --m3e-elevated-card-hover-state-layer-color | `` | State layer color on hover. |
| --m3e-elevated-card-hover-state-layer-opacity | `` | State layer opacity on hover. |
| --m3e-elevated-card-hover-container-elevation | `` | Elevation level on hover. |
| --m3e-elevated-card-focus-text-color | `` | Text color on focus. |
| --m3e-elevated-card-focus-state-layer-color | `` | State layer color on focus. |
| --m3e-elevated-card-focus-state-layer-opacity | `` | State layer opacity on focus. |
| --m3e-elevated-card-focus-container-elevation | `` | Elevation level on focus. |
| --m3e-elevated-card-pressed-text-color | `` | Text color on press. |
| --m3e-elevated-card-pressed-state-layer-color | `` | State layer color on press. |
| --m3e-elevated-card-pressed-state-layer-opacity | `` | State layer opacity on press. |
| --m3e-elevated-card-pressed-container-elevation | `` | Elevation level on press. |
| --m3e-outlined-card-text-color | `` | Foreground color for text content in outlined cards. |
| --m3e-outlined-card-container-color | `` | Background color of the outlined card container. |
| --m3e-outlined-card-container-elevation | `` | Elevation level for outlined card container. |
| --m3e-outlined-card-outline-color | `` | Border color for outlined cards. |
| --m3e-outlined-card-outline-thickness | `` | Border thickness for outlined cards. |
| --m3e-outlined-card-disabled-text-color | `` | Text color when outlined card is disabled. |
| --m3e-outlined-card-disabled-text-opacity | `` | Opacity applied to text when disabled. |
| --m3e-outlined-card-disabled-container-elevation | `` | Elevation level when disabled. |
| --m3e-outlined-card-disabled-container-elevation-color | `` | Shadow color when disabled. |
| --m3e-outlined-card-disabled-container-elevation-opacity | `` | Shadow opacity when disabled. |
| --m3e-outlined-card-disabled-outline-color | `` | Border color when disabled. |
| --m3e-outlined-card-disabled-outline-opacity | `` | Border opacity when disabled. |
| --m3e-outlined-card-hover-text-color | `` | Text color on hover. |
| --m3e-outlined-card-hover-state-layer-color | `` | State layer color on hover. |
| --m3e-outlined-card-hover-state-layer-opacity | `` | State layer opacity on hover. |
| --m3e-outlined-card-hover-container-elevation | `` | Elevation level on hover. |
| --m3e-outlined-card-hover-outline-color | `` | Border color on hover. |
| --m3e-outlined-card-focus-text-color | `` | Text color on focus. |
| --m3e-outlined-card-focus-state-layer-color | `` | State layer color on focus. |
| --m3e-outlined-card-focus-state-layer-opacity | `` | State layer opacity on focus. |
| --m3e-outlined-card-focus-container-elevation | `` | Elevation level on focus. |
| --m3e-outlined-card-focus-outline-color | `` | Border color on focus. |
| --m3e-outlined-card-pressed-text-color | `` | Text color on press. |
| --m3e-outlined-card-pressed-state-layer-color | `` | State layer color on press. |
| --m3e-outlined-card-pressed-state-layer-opacity | `` | State layer opacity on press. |
| --m3e-outlined-card-pressed-container-elevation | `` | Elevation level on press. |
| --m3e-outlined-card-pressed-outline-color | `` | Border color on press. |



---

## Checkbox


The m3e-checkbox component enables users to select one or more options from a set.

```javascript
import "@m3e/web/checkbox";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Basic usage

Checkboxes may be standalone, pre-checked, or indeterminate. When clicked, a cancellable
        input event is emitted followed by a change event. To cancel checked state changes,
        call preventDefault during input.

```html
<m3e-checkbox></m3e-checkbox>
<m3e-checkbox checked></m3e-checkbox>
<m3e-checkbox indeterminate></m3e-checkbox>
```

#### Labels

Associate a label with a checkbox using the label element.

```html
<label><m3e-checkbox></m3e-checkbox> Checkbox 1</label>
<m3e-checkbox id="chk2"></m3e-checkbox>
<label for="chk2">Checkbox 2</label>
```

#### Form Associated

This component participates in form submission as a
        form-associated custom element
        (FACE), contributing its state to the form data. The name attribute defines the key under which the
        component's value is submitted in a form. When checked and not disabled, value (defaults to
        "on") is submitted.

The component honors the disabled state as a property-only control. When disabled
        at runtime, it does not sprout a disabled attribute into the DOM.

#### Disabling

Use the disabled attribute to disable a checkbox. Associated labels are automatically styled to
        show disabled.

```html
<label><m3e-checkbox disabled></m3e-checkbox>Disabled Checkbox 1</label>
<m3e-checkbox id="chk3" disabled></m3e-checkbox>
<label for="chk3">Disabled Checkbox 2</label>
```

#### Required

Use the required attribute to control whether a checkbox must be checked. The
        invalid event fires when a form is submitted and the element fails constraint validation. When
        invalid, labels are automatically styled accordingly.

```html
<form>
  <label>
    <m3e-checkbox name="accepted" required></m3e-checkbox>I accept the Terms and Conditions
  </label>
  <br />
  <m3e-button variant="filled" type="submit">Submit</m3e-button>
</form>
```

### Accessibility

Checkboxes are given the ARIA role="checkbox" aligning its semantic identity with native checkbox
        controls. This ensures screen readers and assistive technologies interpret its behavior correctly.

The component manages and reflects its state via aria-checked:

When disabled using the disabled attribute, aria-disabled="true" is used to convey to
        assistive technologies that the checkbox is disabled. When disabled at runtime, it does not sprout a
        disabled attribute into the DOM.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/checkbox.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| _focusRing |  | `M3eFocusRingElement | undefined` | `` |  |
| _stateLayer |  | `M3eStateLayerElement | undefined` | `` |  |
| _ripple |  | `M3eRippleElement | undefined` | `` |  |
| #clickHandler |  | `` | `` |  |
| #hoverController |  | `` | `new HoverController(this, { target: null, callback: (hovering) => { if (this.disabled) return; if (hovering) { this._stateLayer?.show("hover"); } else { this._stateLayer?.hide("hover"); } }, })` |  |
| #pressedController |  | `` | `new PressedController(this, { target: null, minPressedDuration: 150, callback: (pressed) => { if (this.disabled) return; if (pressed) { this._ripple?.show(0, 0, true); } else { this._ripple?.hide(); } }, })` |  |
| value | value | `string` | `"on"` | A string representing the value of the checkbox. |
| [formValue] |  | `string | File | FormData | null` | `` |  |
| formAssociated |  | `boolean` | `true` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_eventHandler] |  | `` | `` |  |
| labels |  | `NodeListOf<HTMLLabelElement>` | `` | The label elements that the element is associated with. |
| dirty |  | `boolean` | `` | Whether the user has modified the value of the element. |
| pristine |  | `boolean` | `` | Whether the user has not modified the value of the element. |
| touched |  | `boolean` | `` | Whether the user has interacted when the element. |
| untouched |  | `boolean` | `` | Whether the user has not interacted when the element. |
| required | required | `boolean` | `false` | Whether a value is required for the element. |
| optional |  | `` | `` | Whether a value is not required for the element. |
| [_validityMessage] |  | `string | undefined` | `` |  |
| willValidate |  | `boolean` | `` | Whether the element is a submittable element that is a candidate for constraint validation. |
| validity |  | `ValidityState` | `` | The validity state of the element. |
| validationMessage |  | `string` | `` | The error message that would be displayed if the user submits the form, or an empty string if no error message. |
| indeterminate | indeterminate | `boolean` | `false` | Whether the element's checked state is indeterminate. |
| checked | checked | `boolean` | `false` | Whether the element is checked. |
| [_defaultValue] |  | `unknown` | `` |  |
| [_defaultIndeterminate] |  | `boolean` | `false` |  |
| [_formDisabled] |  | `boolean` | `false` |  |
| form |  | `HTMLFormElement | null` | `` | The `HTMLFormElement` associated with this element. |
| name | name | `` | `` | The name that identifies the element when submitting the associated form. |
| disabled | disabled | `boolean` | `false` | Whether the element is disabled. |
| #keyPressed |  | `boolean` | `false` |  |
| #keyDownHandler |  | `` | `` |  |
| #keyUpHandler |  | `` | `` |  |
| #focusOutHandler |  | `` | `` |  |
| [_tabindex] |  | `number` | `0` |  |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Events

| Name | Description |
| --- | --- |
| input | Emitted when the checked state changes. |
| change | Emitted when the checked state changes. |
| invalid | Emitted when a form is submitted and the element fails constraint validation. |
| click | Emitted when the element is clicked. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-checkbox-icon-size | `` | Size of the checkbox icon inside the container. |
| --m3e-checkbox-container-size | `` | Base size of the checkbox container. |
| --m3e-checkbox-container-shape | `` | Border radius of the icon container. |
| --m3e-checkbox-unselected-outline-thickness | `` | Border thickness for unselected state. |
| --m3e-checkbox-unselected-outline-color | `` | Border color for unselected state. |
| --m3e-checkbox-unselected-hover-outline-color | `` | Border color on hover when unselected. |
| --m3e-checkbox-unselected-disabled-outline-color | `` | Base color for disabled unselected outline. |
| --m3e-checkbox-unselected-disabled-outline-opacity | `` | Opacity for disabled unselected outline. |
| --m3e-checkbox-unselected-error-outline-color | `` | Border color for invalid unselected state. |
| --m3e-checkbox-selected-container-color | `` | Background color for selected container. |
| --m3e-checkbox-selected-icon-color | `` | Icon color for selected state. |
| --m3e-checkbox-selected-disabled-container-color | `` | Base color for disabled selected container. |
| --m3e-checkbox-selected-disabled-container-opacity | `` | Opacity for disabled selected container. |
| --m3e-checkbox-selected-disabled-icon-color | `` | Base color for disabled selected icon. |
| --m3e-checkbox-selected-disabled-icon-opacity | `` | Opacity for disabled selected icon. |
| --m3e-checkbox-unselected-hover-color | `` | Ripple hover color for unselected state. |
| --m3e-checkbox-unselected-focus-color | `` | Ripple focus color for unselected state. |
| --m3e-checkbox-unselected-ripple-color | `` | Ripple base color for unselected state. |
| --m3e-checkbox-selected-hover-color | `` | Ripple hover color for selected state. |
| --m3e-checkbox-selected-focus-color | `` | Ripple focus color for selected state. |
| --m3e-checkbox-selected-ripple-color | `` | Ripple base color for selected state. |
| --m3e-checkbox-unselected-error-hover-color | `` | Ripple hover color for invalid unselected state. |
| --m3e-checkbox-unselected-error-focus-color | `` | Ripple focus color for invalid unselected state. |
| --m3e-checkbox-unselected-error-ripple-color | `` | Ripple base color for invalid unselected state. |
| --m3e-checkbox-selected-error-hover-color | `` | Ripple hover color for invalid selected state. |
| --m3e-checkbox-selected-error-focus-color | `` | Ripple focus color for invalid selected state. |
| --m3e-checkbox-selected-error-ripple-color | `` | Ripple base color for invalid selected state. |



---

## Chips


The @m3e/web/chips module provides expressive, accessible chip components for actions, input,
        filtering, and suggestions.

```javascript
import "@m3e/web/chips";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Non-interactive chips

Use the m3e-chip component to present a non-interactive chip. You can optionally nest chips in a
        m3e-chip-set which provides default spacing between chips.

```html
<m3e-chip-set>
  <m3e-chip>Confidential</m3e-chip>
  <m3e-chip>Draft</m3e-chip>
  <m3e-chip>Finance</m3e-chip>
  <m3e-chip>Presentation</m3e-chip>
</m3e-chip-set>
```

##### Variants

All chip types support two appearance variants: outlined (default) and elevated. Use
        the variant attribute to change a chip's appearance.

```html
<m3e-chip>Outlined</m3e-chip>
<m3e-chip variant="elevated">Elevated</m3e-chip>
```

##### Orientation

Chips can be stacked vertically using the vertical attribute of a m3e-chip-set.

```html
<m3e-chip-set vertical>
  <m3e-chip>Confidential</m3e-chip>
  <m3e-chip>Draft</m3e-chip>
  <m3e-chip>Finance</m3e-chip>
  <m3e-chip>Presentation</m3e-chip>
</m3e-chip-set>
```

##### Icons

The m3e-chip provides slots for two icons. Use the icon slot to present an icon before
        a chip's label and use the trailing-icon slot to present an icon after it. While not required, the
        following example uses the m3e-icon component from @m3e/icon to present icons using
        Material Symbols.

```html
<m3e-chip>
  <m3e-icon slot="icon" name="finance"></m3e-icon>
  Finance
</m3e-chip>
```

#### Assist chips

Use the m3e-assist-chip to perform a smart or automated action that can span multiple applications.

```html
<m3e-assist-chip>Outlined Assist</m3e-assist-chip>
<m3e-assist-chip variant="elevated">Elevated Assist</m3e-assist-chip>
```

##### Icons

The m3e-assist-chip provides a single slot, icon, to present an icon before a chip's
        label. Trailing icons are not supported for this chip type.

```html
<m3e-assist-chip>
  <m3e-icon slot="icon" name="finance"></m3e-icon>
  Finance
</m3e-assist-chip>
```

##### Disabling

Use the disabled attribute to disable an assist chip. By default, disabled chips are not focusable
        with the keyboard. You can use the disabled-interactive attribute to support
        focusability of disabled controls
        to increase their discoverability.

```html
<m3e-assist-chip disabled>Disabled</m3e-assist-chip>
<m3e-assist-chip disabled-interactive>Disabled Interactive</m3e-assist-chip>
```

##### Types

Use the type attribute to control the behavior of an assist chip. By default, type is
        button. You can change this to submit or reset to submit or reset a
        parenting form when clicked. When submitting a form, you can use the name and
        value attributes to specify a value.

##### Links

Assist chips can also behave like links by specifying a URL using the href attribute. You can also
        specify target, rel and download similar to native anchor tags.

```html
<m3e-assist-chip href="https://www.google.com" target="_blank">
  Google<
</m3e-assist-chip>
```

#### Filter chips

Use the m3e-filter-chip and m3e-filter-chip-set components to present chips that users
        can select or deselect to filter content or data sets.

```html
<m3e-filter-chip-set>
  <m3e-filter-chip>Outlined</m3e-filter-chip>
  <m3e-filter-chip variant="elevated">Elevated</m3e-filter-chip>
</m3e-filter-chip-set>
```

##### Icons

The m3e-filter-chip provides slots for two icons. Use the icon slot to present an icon
        before a chip's label and use the trailing-icon slot to present an icon after it.

When selected, a filter chip's icon is replaced with a check icon.

```html
<m3e-filter-chip-set aria-label="Filter by topic">
  <m3e-filter-chip selected>
    <m3e-icon slot="icon" name="palette"></m3e-icon>Design
  </m3e-filter-chip>
  <!-- Additional chips omitted for brevity -->
</m3e-filter-chip-set>
```

##### Selection

Filter chips support both single-select and multi-select modes. Use the
        multi attribute of m3e-filter-chip-set to allow multiple chips to be selected
        simultaneously.

Use the selected attribute to control the selected state of a m3e-filter-chip. When
        clicked, a cancellable input event is emitted followed by a change event. To cancel
        selection change, call preventDefault during input.

```html
<m3e-filter-chip-set aria-label="Filter by topic" multi>
  <m3e-filter-chip selected>
    <m3e-icon slot="icon" name="palette"></m3e-icon>Design
  </m3e-filter-chip>
  <m3e-filter-chip selected>
    <m3e-icon slot="icon" name="accessibility_new"></m3e-icon>Accessibility
  </m3e-filter-chip>
  <!-- Additional chips omitted for brevity -->
</m3e-filter-chip-set>
```

##### Disabling

Use the disabled attribute to disable a filter chip. By default, disabled chips are not focusable
        with the keyboard. You can use the disabled-interactive attribute to support
        focusability of disabled controls
        to increase their discoverability.

```html
<m3e-filter-chip-set aria-label="Filter by topic">
  <m3e-filter-chip disabled>
    <m3e-icon slot="icon" name="palette"></m3e-icon>Design
  </m3e-filter-chip>
  <m3e-filter-chip disabled-interactive>
    <m3e-icon slot="icon" name="accessibility_new"></m3e-icon>Accessibility
  </m3e-filter-chip>
  <!-- Additional chips omitted for brevity -->
</m3e-filter-chip-set>
```

You can also use the disabled attribute of m3e-filter-chip-set to disable the chip set
        in its entirety.

```html
<m3e-filter-chip-set aria-label="Filter by topic" multi disabled>
  <!-- Chips omitted for brevity -->
</m3e-filter-chip-set>
```

##### Hiding the selection indicator

Use the hide-selection-indicator attribute of m3e-filter-chip-set to hide selection
        indicators. If a filter chip has an icon via use of the icon slot, the icon is retained upon
        selection.

```html
<m3e-filter-chip-set aria-label="Filter by topic" hide-selection-indicator>
  <m3e-filter-chip>Design </m3e-filter-chip>
  <m3e-filter-chip>Accessibility </m3e-filter-chip>
  <m3e-filter-chip><m3e-icon slot="icon" name="motion_photos_on"></m3e-icon>Motion </m3e-filter-chip>
  <m3e-filter-chip><m3e-icon slot="icon" name="description"></m3e-icon>Documentation </m3e-filter-chip>
</m3e-filter-chip-set>>
```

##### Form Associated

Filter chips can participate in form submission as a
        form-associated custom element
        (FACE), contributing its state to the form data. The name attribute defines the key under which the
        component's value is submitted in a form. The chip set's value is determined by selected chips. You can use the
        value of a m3e-filter-chip to control a chip's value. Otherwise, the value is derived
        from the chip's label (default slot). When multiple chips are selected, form data will include multiple entries
        keyed by the same name.

The component honors the disabled state (on the chip set itself) as a
        property-only control. When disabled at runtime, it does not sprout a
        disabled attribute into the DOM.

#### Input chips

The m3e-input-chip-set component enables users to input, display, and manage a collection of
        discrete values as input chips. Designed for expressive, accessible forms, it supports keyboard navigation,
        validation, and seamless integration with m3e-form-field. See
        Form Field for more information.

Use the input slot of the m3e-input-chip-set to designate the input element associated
        with the component. When change is fired on the input, the chip set adds a new removable
        m3e-input-chip to the set. Users can press BACKSPACE to remove chips or click the
        remove button on individual chips. If a chip is focused, users can press DELETE to remove the chip.

The m3e-input-chip-set component raises a change event when chips are added to, or
        removed from, the set. Use the event's detail.type to determine whether the type of change was
        "add" or "remove". The event's detail also includes
        value and chip properties.

```html
<m3e-form-field>
  <label slot="label" for="keywords">Keywords</label>
  <m3e-input-chip-set aria-label="Enter keywords">
    <input id="keywords" slot="input" placeholder="New keyword..." />
  </m3e-input-chip-set>
</m3e-form-field>
```

##### Prepopulated chips

You can prepopulate a m3e-input-chip-set with chips using the
        m3e-input-chip component. Use the removable attribute to control whether a button is
        presented that allows the user to remove an input chip. This also controls whether BACKSPACE can be
        used to delete a chip using the keyboard.

```html
<m3e-form-field>
  <label slot="label" for="keywords">Keywords</label>
  <m3e-input-chip-set aria-label="Enter keywords">
    <m3e-input-chip removable>Design</m3e-input-chip>
    <m3e-input-chip removable>Accessibility</m3e-input-chip>
    <m3e-input-chip removable>Motion</m3e-input-chip>
    <input id="keywords" slot="input" placeholder="New keyword..." />
  </m3e-input-chip-set>
</m3e-form-field>
```

##### Disabling

Use the disabled attribute of m3e-input-chip-set to disable the chip set in its
        entirety, including its corresponding input and any prepopulated chips. In addition, chips cannot
        be removed when disabled.

```html
<m3e-form-field>
  <label slot="label" for="keywords">Keywords</label>
  <m3e-input-chip-set aria-label="Enter keywords" disabled>
    <m3e-input-chip removable>Design</m3e-input-chip>
    <m3e-input-chip removable>Accessibility</m3e-input-chip>
    <m3e-input-chip removable>Motion</m3e-input-chip>
    <input id="keywords" slot="input" placeholder="New keyword..." />
  </m3e-input-chip-set>
</m3e-form-field>
```

##### Form Associated

Input chips can participate in form submission as a
        form-associated custom element
        (FACE), contributing its state to the form data. The name attribute defines the key under which the
        component's value is submitted in a form. The chip set's value is determined by its chips. When multiple chips
        are specified, form data will include multiple entries keyed by the same name.

The component honors the disabled state (on the chip set itself) as a
        property-only control. When disabled at runtime, it does not sprout a
        disabled attribute into the DOM.

#### Suggestion chips

Use the m3e-suggestion-chip component to offer users contextually relevant actions or responses.
        This component is visually and functionally equivalent to m3e-assist-chip, differing only in
        semantic intent. It encodes contextual suggestion rather than passive assistance, guiding user action through
        implied relevance.

```html
<m3e-suggestion-chip>Outlined Suggestion</m3e-suggestion-chip>
<m3e-suggestion-chip variant="elevated">Elevated Suggestion</m3e-suggestion-chip>
```

##### Icons

The m3e-suggestion-chip provides a single slot, icon, to present an icon before a
        chip's label. Trailing icons are not supported for this chip type.

```html
<m3e-suggestion-chip>
  <m3e-icon slot="icon" name="lightbulb"></m3e-icon>
  Try budget planner
</m3e-suggestion-chip>
```

##### Disabling

Use the disabled attribute to disable a suggestion chip. By default, disabled chips are not
        focusable with the keyboard. You can use the disabled-interactive attribute to support
        focusability of disabled controls
        to increase their discoverability.

```html
<m3e-suggestion-chip disabled>Disabled</m3e-suggestion-chip>
<m3e-suggestion-chip disabled-interactive>Disabled Interactive</m3e-suggestion-chip>
```

##### Types

Use the type attribute to control the behavior of a suggestion chip. By default,
        type is button. You can change this to submit or reset to
        submit or reset a parenting form when clicked. When submitting a form, you can use the name and
        value attributes to specify a value.

##### Links

Suggestion chips can also behave like links by specifying a URL using the href attribute. You can
        also specify target, rel and download similar to native anchor tags.

```html
<m3e-suggestion-chip href="https://www.google.com" target="_blank">
  Google<
</m3e-suggestion-chip>
```

### Accessibility

By default, m3e-chip and m3e-chip-set are not given an ARIA role, indicating that they
        are treated as neutral, non-semantic elements in the accessibility tree unless explicitly referenced or
        annotated.

Chip sets, regardless of variant (e.g., filter, input, suggestion), are annotated with
        aria-orientation="vertical" when rendered in a vertical layout. This attribute communicates
        directional flow to assistive technologies, ensuring spatial clarity and navigational predictability for screen
        reader users.

By default, action and suggestion chips are given the ARIA role button, indicating they are
        clickable elements that trigger actions. When href is specified, the ARIA role link is
        used instead of button to convey the chip provides an interactive reference to a resource. In
        addition, the chip presents an internal anchor, hidden from assistive technologies, used to invoke native
        browser features such a context menu options and tooltips.

When disabling using either the disabled or disabled-interactive attribute,
        aria-disabled="true" is used to convey to assistive technologies that the chip is disabled. If
        disabled using disabled-interactive, tabindex is retained to convey that the chip
        continues to be interactive.

Filter chip sets are given the ARIA role="radiogroup" and chips are given
        role="radio" for single-select chip sets. For multi-select, sets are given
        role="group" and chips are given role="button". When selected, the chip's selection
        state is reflected using aria-checked for single-select chips sets and
        aria-pressed for multi-select chips sets.

Input chip sets are given ARIA role="grid" and chips are given role="row".
        Additionally, the internal content of an input chip (icons and label) are given ARIA
        role="gridcell" and the remove button's container is given role="gridcell". This
        pattern enables assistive technologies to interpret input chips as structured, interactive rows—enhancing
        clarity, predictability, and discoverability for users navigating via screen readers or keyboard.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/chips.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.





---

## Content Pane


The m3e-content-pane component renders a shaped surface with padding and vertical scrolling for
        document-like content.

```javascript
import "@m3e/web/content-pane";
```

### Usage

Use the m3e-content-pane to render a shaped surface with padding and vertical scrolling for
        document-like content. Inline padding is automatically adjusted to provide uniform spacing by compensating for
        platform scrollbar width, ensuring the content remains visually centered.

The following example is shown inside a filled card to demonstrate the content pane's default surface color and
        shape.

```html
<m3e-content-pane>
  <m3e-heading variant="display" size="large">Content header</m3e-heading>
  <p>
    <!-- Content omitted for brevity -->
  </p>
</m3e-content-pane>
```

### Accessibility

By default, content panes are not given an ARIA role, indicating that they are treated as neutral, non-semantic
        elements in the accessibility tree unless explicitly referenced or annotated.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/content-pane.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| [_wasConnected] |  | `boolean` | `false` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the content of the pane. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-content-pane-container-shape | `` | Corner radius applied to the pane’s outer surface. |
| --m3e-content-pane-container-color | `` | Background color of the pane’s surface. |
| --m3e-content-pane-container-padding | `` | Internal padding applied to all sides of the scrollable content. |



---

## Datepicker




```javascript
import "@m3e/web/datepicker";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Date string handling

Different browsers interpret date strings in inconsistent ways, especially when the string resembles an ISO date
        but does not include a time or timezone. To ensure predictable behavior across environments,
        m3e-datepicker uses a consistent, standards-aligned parsing model instead of relying on the
        browser's built-in Date.parse() rules.

When m3e-datepicker receives a date string, it automatically detects whether the value matches one
        of the ISO-8601 formats that can be parsed safely and unambiguously:

Strings in these formats are converted into local Date objects without unexpected timezone shifts.
        This prevents issues such as date-only values drifting into the previous or next day when interpreted as UTC. If
        a string does not follow one of these ISO-compatible patterns, parsing may be ambiguous or unsupported. For the
        most reliable results, use one of the formats above.

#### Basic usage

Use the m3e-datepicker-toggle to open a m3e-datepicker. This component should be
        nested inside a clickable element and be associated with a picker by setting the for attribute to the id of the
        picker to open.

```html
<m3e-form-field variant="outlined">
  <label slot="label" for="field">Date Field</label>
  <input autocomplete="off" id="field" />
  <m3e-icon-button slot="suffix">
    <m3e-icon name="calendar_today"></m3e-icon>
    <m3e-datepicker-toggle for="datepicker"></m3e-datepicker-toggle>
  </m3e-icon-button>
  <span slot="hint">MM/DD/YYYY</span>
</m3e-form-field>
<m3e-datepicker id="datepicker"></m3e-datepicker>
```

#### Variants

The m3e-datepicker supports three appearance variants: docked (default),
        modal, and auto. Use the variant attribute to control how the picker is
        presented. When set to auto, the picker automatically selects the appropriate appearance based on
        the current screen size.

When using the modal variant, the value of the label attribute is used as the header
        text for the modal dialog.

All examples in this page use variant="auto".

```html
<m3e-datepicker variant="auto"></m3e-datepicker>
```

#### Date selection

Use the date attribute to set the currently selected date, and listen for the
        change event to react when the user selects a new one. You can also enable the
        clearable attribute to display a button that clears the current selection.

```html
<!-- Form field omitted for brevity -->
<m3e-datepicker id="datepicker" date="2026-01-01" clearable></m3e-datepicker>
```

```javascript
const picker = document.querySelector("#datepicker");
const field = document.querySelector("#field");
field.value = toLocaleDateString(picker.date);
picker.addEventListener("change", () => {
  field.value = toLocaleDateString(picker.date);
});
```

#### Start date

By default, a datepicker opens to the selected date, or to today if no date is set. You can override this by
        using the start-at attribute to specify the date that m3e-datepicker should initially
        display.

```html
<!-- Form field omitted for brevity -->
<m3e-datepicker id="datepicker" start-at="2026-01-01"></m3e-datepicker>
```

#### Start view

The start-view attribute can be used to set the view that will show up when the calendar first
        opens. It can be set to month, year, or multi-year; by default it will
        open to month view.

```html
<!-- Form field omitted for brevity -->
<m3e-datepicker id="datepicker" start-view="multi-year"></m3e-datepicker>
```

#### Date ranges

To select a range of dates instead of a single date, use the
        range-start and range-end attributes. Setting range-start puts the
        calendar into range-selection mode. When the user selects a date after the current range-start,
        both date and range-end are updated to that value. If the user selects a date before
        the current range-start, the range is reset and both date and
        range-start are set to the newly selected date.

```html
<m3e-form-field variant="outlined">
  <label slot="label" for="field">Date Range Field</label>
  <input autocomplete="off" id="field" />
  <m3e-icon-button slot="suffix">
    <m3e-icon name="calendar_today"></m3e-icon>
    <m3e-datepicker-toggle for="range-picker"></m3e-datepicker-toggle>
  </m3e-icon-button>
  <span slot="hint">MM/DD/YYYY - MM/DD/YYYY</span>
</m3e-form-field>

<m3e-datepicker
  id="range-picker"
  range-start="2026-01-01"
  range-end="2026-01-09"
  start-at="2026-01-01"
></m3e-datepicker>
```

```javascript
const picker = document.querySelector("#range-picker");
const field = document.querySelector("#field");
field.value = toLocaleDateString(picker.rangeStart) + " - " + toLocaleDateString(picker.rangeEnd);
picker.addEventListener("change", () => {
  field.value = toLocaleDateString(picker.rangeStart) + " - " + toLocaleDateString(picker.rangeEnd);
});
```

#### Min and max dates

Use the min-date and max-date to disable all dates on the calendar before or after the
        respective values and prevent the user from advancing the calendar past the month or year (depending on current
        view) containing the minimum or maximum date.

```html
<!-- Form field omitted for brevity -->
<m3e-datepicker
  id="picker1"
  start-at="2026-04-01"
  min-date="2026-01-01"
  max-date="2026-04-30"
></m3e-datepicker>
```

#### Blackout dates

Use the blackoutDates property to specify a function used to determine whether a date is disabled
        and cannot be selected by the user.

```html
document.querySelector("#blackout-dates").blackoutDates = (date) => isWeekend(date);
```

#### Special dates

Use the specialDates property to specify a function used to determine whether a date has a
        highlighted look and feel. You can use the --m3e-calendar-item-special-container-color,
        --m3e-calendar-item-special-color, --m3e-calendar-item-special-ripple-color,
        --m3e-calendar-item-special-hover-color, and
        --m3e-calendar-item-special-focus-color CSS properties to style special dates.

```html
document.querySelector("#special-dates").specialDates = (date) => isHoliday(date);
```

### Internationalization

m3e-datepicker uses the Gregorian calendar, and all date formatting is handled by the browser's
        Intl APIs based on the active locale.

### Accessibility

Datepickers are given ARIA role="dialog" to identify the picker surface as a discrete interactive
        region that opens above the page and requires user attention. When the picker is shown in its modal variant, it
        also sets aria-modal="true" to indicate that the rest of the page is inert and that focus is
        trapped within the dialog until it is dismissed. In docked mode, the picker omits
        aria-modal entirely, since the surrounding page remains interactive and the surface behaves like an
        anchored popover rather than a blocking dialog.

Datepicker toggles add aria-haspopup="dialog" to its parenting element indicating to assistive
        technologies that activating the control will open a dialog.

The calendar is fully accessible and exposes clear semantics for assistive technologies. The header contains
        navigation controls, each with an accessible label that can be customized through attributes. The calendar grid
        is implemented using role="grid", with each date cell using role="gridcell" and
        containing a focusable element with role="button". Selected dates and range boundaries are
        indicated using aria-pressed, while today's date is marked with aria-current="date".
        Each cell includes a visually hidden, locale-aware full date string for screen readers, while the visible text
        shows only the day number. Day-of-week headers use abbreviated labels but include visually hidden full names
        (such as “Monday”) to ensure clear, unambiguous announcements.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/datepicker.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js"
      "@m3e/web/core/anchoring": "/node_modules/@m3e/web/dist/core-anchoring.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js",
      "@m3e/web/core/platform": "/node_modules/@m3e/web/dist/core-platform.js"
      "@m3e/web/calendar": "/node_modules/@m3e/web/dist/calendar.js",
      "@m3e/web/button": "/node_modules/@m3e/web/dist/button.js",
      "@m3e/web/icon-button": "/node_modules/@m3e/web/dist/icon-button.js",
      "@m3e/web/tooltip": "/node_modules/@m3e/web/dist/tooltip.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| _date |  | `Date | null | undefined` | `` |  |
| _rangeStart |  | `Date | null | undefined` | `` |  |
| _rangeEnd |  | `Date | null | undefined` | `` |  |
| _calendar |  | `M3eCalendarElement` | `` |  |
| _variant |  | `Exclude<DatepickerVariant, "auto"> | undefined` | `` |  |
| #breakpointUnobserve |  | `() => void | undefined` | `` |  |
| #trigger |  | `HTMLElement | undefined` | `` |  |
| #anchor |  | `HTMLElement | undefined` | `` |  |
| #anchorCleanup |  | `() => void | undefined` | `` |  |
| #scrollLockController |  | `` | `new ScrollLockController(this)` |  |
| #inertController |  | `` | `new InertController(this)` |  |
| #documentClickHandler |  | `` | `` |  |
| #documentKeyDownHandler |  | `` | `` |  |
| #toggleHandler |  | `` | `` |  |
| variant | variant | `DatepickerVariant` | `"docked"` | The appearance variant of the picker. |
| startView | start-view | `CalendarView` | `"month"` | The initial view used to select a date. |
| date | date | `Date | null` | `null` | The selected date. |
| startAt | start-at | `Date | null` | `null` | A date specifying the period (month or year) to start the calendar in. |
| minDate | min-date | `Date | null` | `null` | The minimum date that can be selected. |
| maxDate | max-date | `Date | null` | `null` | The maximum date that can be selected. |
| rangeStart | range-start | `Date | null` | `null` | Start of a date range. |
| rangeEnd | range-end | `Date | null` | `null` | End of a date range. |
| blackoutDates |  | `((date: Date) => boolean) | null` | `null` | A function used to determine whether a date cannot be selected. |
| specialDates |  | `((date: Date) => boolean) | null` | `null` | A function used to determine whether a date is special. |
| previousMonthLabel | previous-month-label | `string` | `"Previous month"` | The accessible label given to the button used to move to the previous month. |
| previousYearLabel | previous-year-label | `string` | `"Previous year"` | The accessible label given to the button used to move to the previous year. |
| previousMultiYearLabel | previous-multi-year-label | `string` | `"Previous 24 years"` | The accessible label given to the button used to move to the previous 24 years. |
| nextMonthLabel | next-month-label | `string` | `"Next month"` | The accessible label given to the button used to move to the next month. |
| nextYearLabel | next-year-label | `string` | `"Next year"` | The accessible label given to the button used to move to the next year. |
| nextMultiYearLabel | next-multi-year-label | `string` | `"Next 24 years"` | The accessible label given to the button used to move to the next 24 years. |
| clearable | clearable | `boolean` | `false` | Whether the user can clear the selected date and close the picker. |
| clearLabel | clear-label | `string` | `"Clear"` | The label given to the button used clear the selected date and close the picker. |
| confirmLabel | confirm-label | `string` | `"OK"` | The label given to the button used apply the selected date and close the picker. |
| dismissLabel | dismiss-label | `string` | `"Cancel"` | The label given to the button used discard the selected date and close the picker. |
| label | label | `string` | `"Select date"` | The label given to the the picker. |
| isOpen |  | `` | `` | Whether the picker is open. |
| currentVariant |  | `Exclude<DatepickerVariant, "auto">` | `` | The current variant applied to the picker. |
| [_wasConnected] |  | `boolean` | `false` |  |
| formAssociated |  | `` | `formAssociated` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Events

| Name | Description |
| --- | --- |
| change | Dispatched when the selected date changes. |
| beforetoggle | Dispatched before the toggle state changes. |
| toggle | Dispatched after the toggle state has changed. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-datepicker-container-padding-block | `` | Block‑axis padding of the date picker container. |
| --m3e-datepicker-container-padding-inline | `` | Inline‑axis padding of the date picker container. |
| --m3e-datepicker-container-color | `` | Background color of the standard container surface. |
| --m3e-datepicker-container-elevation | `` | Elevation shadow applied to the container surface. |
| --m3e-datepicker-modal-headline-color | `` | Color used for the modal headline text. |
| --m3e-datepicker-modal-headline-font-size | `` | Font size used for the modal headline text. |
| --m3e-datepicker-modal-headline-font-weight | `` | Font weight used for the modal headline text. |
| --m3e-datepicker-modal-headline-line-height | `` | Line height used for the modal headline text. |
| --m3e-datepicker-modal-headline-tracking | `` | Letter spacing used for the modal headline text. |
| --m3e-datepicker-modal-supporting-text-color | `` | Color used for supporting text in modal mode. |
| --m3e-datepicker-modal-supporting-text-font-size | `` | Font size used for supporting text in modal mode. |
| --m3e-datepicker-modal-supporting-text-font-weight | `` | Font weight used for supporting text in modal mode. |
| --m3e-datepicker-modal-supporting-text-line-height | `` | Line height used for supporting text in modal mode. |
| --m3e-datepicker-modal-supporting-text-tracking | `` | Letter spacing used for supporting text in modal mode. |
| --m3e-datepicker-actions-padding-inline | `` | Inline‑axis padding of the action row. |
| --m3e-datepicker-docked-container-color | `` | Background color of the container in docked mode. |
| --m3e-datepicker-docked-container-shape | `` | Corner radius of the container in docked mode. |
| --m3e-datepicker-modal-container-color | `` | Background color of the container in modal mode. |
| --m3e-datepicker-modal-container-shape | `` | Corner radius of the container in modal mode. |
| --m3e-divider-thickness | `` | Thickness of divider elements within the picker. |
| --m3e-divider-color | `` | Color of divider rules within the picker. |
| --m3e-dialog-scrim-color | `` | Base color used for the modal scrim behind the picker. |
| --m3e-dialog-scrim-opacity | `` | Opacity applied to the scrim color in modal mode. |



---

## Dialog


The m3e-dialog component presents important prompts, alerts, and actions in user flows.

```javascript
import "@m3e/web/dialog";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

NOTE: this page is presented in a nested iframe.

#### Anatomy

The m3e-dialog component supports structured composition through named slots, enabling flexible
        layout and expressive content delivery:

```html
<m3e-button variant="filled">
  <m3e-dialog-trigger for="dlg">Open Dialog</m3e-dialog-trigger>
</m3e-button>
<m3e-dialog id="dlg" dismissible>
  <span slot="header">Lorem ipsum dolor sit amet</span>
  <!-- Content omitted for brevity -->
  <div slot="actions" end>
    <m3e-button autofocus><m3e-dialog-action return-value="ok">Close</m3e-dialog-action></m3e-button>
  </div>
</m3e-dialog>
```

#### Opening

Use the m3e-dialog-trigger to open a dialog. This component should be nested inside a clickable
        element and be associated with a dialog by setting the for attribute to the id of the
        dialog to open.

When its parent is clicked, it opens the dialog. When the dialog is closed, focus is stored to the parenting
        element.

Alternatively, you can programmatically open a dialog using the show method.

```html
<m3e-button variant="filled">
  <m3e-dialog-trigger for="dlg">Open Dialog</m3e-dialog-trigger>
</m3e-button>
<m3e-dialog id="dlg" dismissible>
  <!-- Content omitted for brevity -->
</m3e-dialog>
```

#### Actions

When closed, the m3e-dialog emits a closed event. Actions are used to designate a
        return value, set on the dialog when closed. Use the m3e-dialog-action component define an action.

When the parenting element of a m3e-dialog-action is clicked, it sets the
        returnValue property of its parenting m3e-dialog to the value of the
        return-value attribute and closes the dialog.

Alternatively, you can programmatically close a dialog using the hide method.

```html
<m3e-button>
    <m3e-dialog-action return-value="ok">Close</m3e-dialog-action>
</m3e-button>
```

#### Dismissible

By default, a close (or dismiss) button is not presented for a dialog. Use the
        dismissible attribute of the m3e-dialog to control this behavior. You can change the
        icon using the close-icon slot and change the accessible label using the
        close-label attribute.

#### Disabling close

The component provides an accessible experience by allowing users to click a dialog's backdrop or press
        ESCAPE to close a dialog. When this occurs, the cancel event is emitted. Use the
        disable-close attribute of the m3e-dialog to disable this behavior.

#### Focus management

The component provides an accessible experience by providing a focus trap used to keep focus within a dialog.
        Use the no-focus-trap attribute of the m3e-dialog to disable this behavior.

In addition, you can use the autofocus attribute to specify which action should be focused when the
        dialog is opened.

### Accessibility

The m3e-dialog presents an internal dialog element labelled by the content of the
        header slot. You can use the alert attribute to specify whether the ARIA
        role="alertdialog" is applied to the internal dialog.

Dialog triggers add aria-haspopup="dialog" to its parenting element indicating to assistive
        technologies that activating the control will open a dialog.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/dialog.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/icon-button": "/node_modules/@m3e/web/dist/icon-button.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| __nextId |  | `number` | `0` |  |
| #id |  | `` | `M3eDialogElement.__nextId++` |  |
| #open |  | `boolean` | `false` |  |
| #escapePressedWithoutCancel |  | `boolean` | `false` |  |
| _withActions |  | `boolean` | `false` |  |
| _base |  | `HTMLDialogElement` | `` |  |
| _content |  | `HTMLDialogElement` | `` |  |
| #scrollLockController |  | `` | `new ScrollLockController(this)` |  |
| alert | alert | `boolean` | `false` | Whether the dialog is an alert. |
| open | open | `` | `false` | Whether the dialog is open. |
| dismissible | dismissible | `boolean` | `false` | Whether a button is presented that can be used to close the dialog. |
| disableClose | disable-close | `boolean` | `false` | Whether users cannot click the backdrop or press ESC to dismiss the dialog. |
| noFocusTrap | no-focus-trap | `boolean` | `false` | Whether to disable focus trapping, which keeps keyboard `Tab` navigation within the dialog. |
| closeLabel | close-label | `string` | `"Close"` | The accessible label given to the button used to dismiss the dialog. |
| returnValue |  | `string` | `""` | The return value of the dialog. |
| formAssociated |  | `` | `formAssociated` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the content of the dialog. |
| header | Renders the header of the dialog. |
| actions | Renders the actions of the dialog. |
| close-icon | Renders the icon of the button used to close the dialog. |

#### Events

| Name | Description |
| --- | --- |
| opening | Emitted when the dialog begins to open. |
| opened | Emitted when the dialog has opened. |
| closing | Emitted when the dialog begins to close. |
| closed | Emitted when the dialog has closed. |
| cancel | Emitted when the dialog is cancelled. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-dialog-shape | `` | Border radius of the dialog container. |
| --m3e-dialog-min-width | `` | Minimum width of the dialog. |
| --m3e-dialog-max-width | `` | Maximum width of the dialog. |
| --m3e-dialog-color | `` | Foreground color of the dialog. |
| --m3e-dialog-container-color | `` | Background color of the dialog container. |
| --m3e-dialog-scrim-color | `` | Color of the scrim (backdrop overlay). |
| --m3e-dialog-scrim-opacity | `` | Opacity of the scrim when open. |
| --m3e-dialog-header-container-color | `` | Background color of the dialog header. |
| --m3e-dialog-header-color | `` | Foreground color of the dialog header. |
| --m3e-dialog-header-font-size | `` | Font size for the dialog header. |
| --m3e-dialog-header-font-weight | `` | Font weight for the dialog header. |
| --m3e-dialog-header-line-height | `` | Line height for the dialog header. |
| --m3e-dialog-header-tracking | `` | Letter spacing for the dialog header. |
| --m3e-dialog-content-color | `` | Foreground color of the dialog content. |
| --m3e-dialog-content-font-size | `` | Font size for the dialog content. |
| --m3e-dialog-content-font-weight | `` | Font weight for the dialog content. |
| --m3e-dialog-content-line-height | `` | Line height for the dialog content. |
| --m3e-dialog-content-tracking | `` | Letter spacing for the dialog content. |



---

## Divider


The m3e-divider component visually separates content within layouts, lists, or containers using a
        thin, unobtrusive line.

```javascript
import "@m3e/web/divider";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Lists

The following example illustrates use of the m3e-divider to provide separators between items in a
        m3e-list. For more information on lists, see List.

```html
<m3e-list>
  <m3e-list-item>Item 1</m3e-list-item>
  <m3e-divider></m3e-divider>
  <m3e-list-item>Item 2</m3e-list-item>
  <m3e-divider></m3e-divider>
  <m3e-list-item>Item 3</m3e-list-item>
</m3e-list>
```

#### Standalone

A m3e-divider can be used on its own to create a horizontal (or vertical) line.

#### Inset

Use the inset attribute to control whether the divider is inset. Alternatively, use
        inset-start and inset-end to control the start or end inset.

```html
<m3e-divider></m3e-divider>
<m3e-divider inset></m3e-divider>
<m3e-divider inset-start></m3e-divider>
<m3e-divider inset-end></m3e-divider>
```

#### Orientation

Use the vertical attribute to control whether a divider is oriented vertically.

```html
<m3e-divider vertical></m3e-divider>
<m3e-divider vertical inset></m3e-divider>
<m3e-divider vertical inset-start></m3e-divider>
<m3e-divider vertical inset-end></m3e-divider>
```

### Accessibility

The m3e-divider applies the ARIA role="separator", implementing a non-focusable
        separator used to separate content.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/divider.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| vertical | vertical | `boolean` | `false` | Whether the divider is vertically aligned with adjacent content. |
| inset | inset | `boolean` | `false` | Whether the divider is indented with equal padding on both sides. |
| insetStart | inset-start | `boolean` | `false` | Whether the divider is indented with padding on the leading side. |
| insetEnd | inset-end | `boolean` | `false` | Whether the divider is indented with padding on the trailing side. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-divider-thickness | `` | Thickness of the divider line. |
| --m3e-divider-color | `` | Color of the divider line. |
| --m3e-divider-inset-size | `` | When inset, fallback inset size used when no specific start or end inset is provided. |
| --m3e-divider-inset-start-size | `` | When inset, leading inset size. |
| --m3e-divider-inset-end-size | `` | When inset, trailing inset size. |



---

## Drawer Container


The m3e-drawer-container is a responsive layout container that manages collapsible left and right
        drawers alongside main content.

```javascript
import "@m3e/web/drawer-container";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Drawers

The m3e-drawer-container provides the start and end slots for specifying
        drawer elements. The default slot presents the content between drawers. The start and
        end attributes control whether the corresponding drawer is open.

```html
<m3e-drawer-container start end>
  <div slot="start">Start drawer</div>
  <div>Main content</div>
  <div slot="end">End drawer</div>
</m3e-drawer-container>
```

#### Sizes

You can control the drawer widths using the --m3e-drawer-container-width CSS custom property or by
        explicitly setting the width of a drawer.

```html
<m3e-drawer-container start>
  <div slot="start" style="width: 200px;">Start drawer</div>
  <div>Main content</div>
</m3e-drawer-container>
```

#### Modes

The <m3e-drawer-container> supports four expressive drawer modes:

The push and over modes present a scrim overlaying main content, a focus trap keeps
        focus in drawers, and main content becomes inert. Clicking the scrim will automatically close drawers.

Use the start-mode attribute to control the behavior of the start drawer, and
        end-mode to configure the end drawer independently.

```html
<m3e-drawer-container start start-mode="push">
  <div slot="start">Start drawer</div>
  <div>Main content</div>
</m3e-drawer-container>
```

```html
<m3e-drawer-container start start-mode="over">
  <div slot="start">Start drawer</div>
  <div>Main content</div>
</m3e-drawer-container>
```

#### Dividers

Use the start-divider or end-divider to separate the drawer from the content using a
        divider when mode="side". When the mode="auto" and resolves to side, the
        dividers are shown as well.

```html
<m3e-drawer-container end end-mode="side" end-divider>
  <div>Main content</div>
  <div slot="end">End drawer</div>
</m3e-drawer-container>
```

#### Toggle

Use the m3e-drawer-toggle to toggle the opened state of a drawer. This component should be nested
        inside a clickable element and be associated with a slotted drawer by setting the for attribute to
        the id of a drawer.

The following example illustrates use of a m3e-icon-button to toggle a drawer. See
        Icon Button for more information.

```html
<m3e-icon-button slot="leading-icon" aria-label="Menu" toggle>
  <m3e-icon name="menu"></m3e-icon>
  <m3e-icon slot="selected" name="menu_open"></m3e-icon>
  <m3e-drawer-toggle for="nav-drawer"></m3e-drawer-toggle>
</m3e-icon-button>
<m3e-drawer-container start-mode="over">
  <div slot="start" id="nav-drawer">Start drawer</div>
  <div>Main content</div>
</m3e-drawer-container>
```

### Accessibility

The m3e-drawer-container is not given an ARIA role, indicating that it is treated as a neutral,
        non-semantic element in the accessibility tree.

Drawers should each be given an appropriate ARIA role. Consider using a nav element or ARIA
        role="navigation" for start drawers that present links used to navigate an application. An end
        drawer may use a aside element or be given the ARIA role="complementary" when its
        content is related to the main content, but not essential to understanding it. Otherwise,
        role="region" is a good fallback.

Consider nesting a main element inside a m3e-drawer-container's default slot when its
        used as the primary drawer container for an application. Otherwise, consider using a single
        div with ARIA role="region".

```html
<m3e-drawer-container>
  <nav slot="start"></nav>
  <main></main>
  <aside slot="end"></aside>
</m3e-drawer-container>
```

Drawer toggles use aria-controls to associate its parenting element with the drawer, and
        dynamically update aria-expanded to indicate whether the drawer is open.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/drawer-container.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/layout": "/node_modules/@m3e/web/dist/core-layout.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| _startMode |  | `Exclude<DrawerMode, "auto">` | `"side"` |  |
| _endMode |  | `Exclude<DrawerMode, "auto">` | `"side"` |  |
| #breakpointUnobserve |  | `() => void | undefined` | `` |  |
| #disableStartFocusTrap |  | `boolean` | `false` |  |
| #disableEndFocusTrap |  | `boolean` | `false` |  |
| #resizeController |  | `` | `new ResizeController(this, { target: null, skipInitial: true, callback: (entries) => this.#handleDrawerResize(entries), })` |  |
| start | start | `boolean` | `false` | Whether the start drawer is open. |
| startMode | start-mode | `DrawerMode` | `"side"` | The behavior mode of the start drawer. |
| startDivider | start-divider | `boolean` | `false` | Whether to show a divider between the start drawer and content for `side` mode. |
| end | end | `boolean` | `false` | Whether the end drawer is open. |
| endMode | end-mode | `DrawerMode` | `"side"` | The behavior mode of the end drawer. |
| endDivider | end-divider | `boolean` | `false` | Whether to show a divider between the end drawer and content for `side` mode. |
| [_wasConnected] |  | `boolean` | `false` |  |
| formAssociated |  | `` | `formAssociated` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the main content. |
| start | Renders the start drawer. |
| end | Renders the end drawer. |

#### Events

| Name | Description |
| --- | --- |
| change | Emitted when the state of the start or end drawers change. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-drawer-container-color | `` | The background color of the drawer container. |
| --m3e-drawer-container-elevation | `` | The elevation level of the drawer container. |
| --m3e-drawer-container-width | `` | The width of the drawer container. |
| --m3e-drawer-container-scrim-opacity | `` | The opacity of the scrim behind the drawer. |
| --m3e-modal-drawer-start-shape | `` | The shape of the drawer's start edge (typically left in LTR). |
| --m3e-modal-drawer-end-shape | `` | The shape of the drawer's end edge (typically right in LTR). |
| --m3e-modal-drawer-container-color | `` | The background color of the modal drawer container. |
| --m3e-modal-drawer-elevation | `` | The elevation level of the modal drawer container. |
| --m3e-drawer-divider-color | `` | The color of the divider between drawer sections. |
| --m3e-drawer-divider-thickness | `` | The thickness of the divider line. |



---

## Expansion Panel


The @m3e/web/expansion-panel module provides components for organizing content in collapsible
        sections and coordinated groups. It includes the following components:

```javascript
import "@m3e/web/expansion-panel";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Standalone panels

You can use a standalone m3e-expansion-panel to present a collapsible details-summary section. Use
        the header slot to specify the title of a panel and use the default slot for its content.

```html
<m3e-expansion-panel>
  <span slot="header">Panel header</span>
  Panel contents
</m3e-expansion-panel>
```

Use the open attribute to control whether a panel is open (expanded).

```html
<m3e-expansion-panel open>
  <span slot="header">Panel header</span>
  Panel contents
</m3e-expansion-panel>
```

#### Toggles

You can change the toggle position and direction using the toggle-position and
        toggle-direction attributes. Supported positions include: before and
        after (default). Supported directions include vertical (default) and
        horizontal.

```html
<m3e-expansion-panel toggle-position="before" toggle-direction="horizontal">
  <span slot="header">Panel header</span>
  Panel contents
</m3e-expansion-panel>
```

Use the hide-toggle attribute to hide the toggle.

```html
<m3e-expansion-panel hide-toggle>
  <span slot="header">Panel header</span>
  Panel contents
</m3e-expansion-panel>
```

#### Accordion

Use a m3e-accordion to create a coordinated group of panels.

```html
<m3e-accordion>
  <m3e-expansion-panel open>
    <span slot="header">Panel 1</span>
    I am content for the first panel
  </m3e-expansion-panel>
  <!-- Additional panels omitted for brevity -->
</m3e-accordion>
```

By default, only one panel can be open at a time. Use the multi attribute to allow multiple panels
        to be open at the same time.

```html
<m3e-accordion multi>
  <m3e-expansion-panel open>
    <span slot="header">Panel 1</span>
    I am content for the first panel
  </m3e-expansion-panel>
  <!-- Additional panels omitted for brevity -->
</m3e-accordion>
```

### Accessibility

Expansion panels imitate the experience of the native detail and summary elements.
        Internally, a panel's header is given ARIA role="button" and the
        aria-controls attribute with the panel's internal content wrapper's ID. Additionally, the internal
        header's aria-expanded attribute reflects the expanded state of the panel.

Because expansion panel headers are buttons, avoid adding interactive controls in the header slot,
        including buttons and anchors.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/expansion-panel.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| __nextId |  | `number` | `0` |  |
| #id |  | `` | `M3eExpansionPanelElement.__nextId++` |  |
| #contentId |  | `` | ``m3e-expansion-panel-${this.#id}-content`` |  |
| #headerId |  | `` | ``m3e-expansion-panel-${this.#id}-header`` |  |
| #directionalitySubscription |  | `() => void | undefined` | `` |  |
| _header |  | `M3eExpansionHeaderElement | undefined` | `` |  |
| open | open | `boolean` | `false` | Whether the panel is expanded. |
| toggleDirection | toggle-direction | `ExpansionToggleDirection` | `"vertical"` | The direction of the expansion toggle. |
| togglePosition | toggle-position | `ExpansionTogglePosition` | `"after"` | The position of the expansion toggle. |
| hideToggle | hide-toggle | `boolean` | `false` | Whether to hide the expansion toggle. |
| disabled | disabled | `boolean` | `false` | Whether the element is disabled. |
| [_wasConnected] |  | `boolean` | `false` |  |
| formAssociated |  | `` | `formAssociated` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the detail of the panel. |
| actions | Renders the actions bar of the panel. |
| header | Renders the header content. |
| toggle-icon | Renders the expansion toggle icon. |

#### Events

| Name | Description |
| --- | --- |
|  |  |
| opening | Emitted when the expansion panel begins to open. |
| opened | Emitted when the expansion panel has opened. |
| closing | Emitted when the expansion panel begins to close. |
| closed | Emitted when the expansion panel has closed. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-expansion-header-collapsed-height | `` | Height of the header when the panel is collapsed. |
| --m3e-expansion-header-expanded-height | `` | Height of the header when the panel is expanded. |
| --m3e-expansion-header-padding-left | `` | Left padding inside the header. |
| --m3e-expansion-header-padding-right | `` | Right padding inside the header. |
| --m3e-expansion-header-spacing | `` | Spacing between header elements. |
| --m3e-expansion-header-toggle-icon-size | `` | Size of the toggle icon (e.g. chevron). |
| --m3e-expansion-header-font-size | `` | The font size of the header text. |
| --m3e-expansion-header-font-weight | `` | The font weight of the header text. |
| --m3e-expansion-header-line-height | `` | The line height of the header text. |
| --m3e-expansion-header-tracking | `` | Letter spacing (tracking) of the header text. |
| --m3e-expansion-panel-text-color | `` | Color of the panel's text content. |
| --m3e-expansion-panel-disabled-text-color | `` | Color of the panel's text content, when disabled. |
| --m3e-expansion-panel-disabled-text-opacity | `` | Opacity of the panel's text content, when disabled. |
| --m3e-expansion-panel-container-color | `` | Background color of the panel container. |
| --m3e-expansion-panel-elevation | `` | Elevation level when the panel is collapsed. |
| --m3e-expansion-panel-shape | `` | Shape (e.g. border radius) of the panel when collapsed. |
| --m3e-expansion-panel-open-elevation | `` | Elevation level when the panel is expanded. |
| --m3e-expansion-panel-open-shape | `` | Shape (e.g. border radius) of the panel when expanded. |
| --m3e-expansion-panel-content-padding | `` | Padding around the panel's content area. |
| --m3e-expansion-panel-actions-spacing | `` | Spacing between action buttons or elements. |
| --m3e-expansion-panel-actions-padding | `` | Padding around the actions section. |
| --m3e-expansion-panel-actions-divider-thickness | `` | Thickness of the divider above actions. |
| --m3e-expansion-panel-actions-divider-color | `` | Color of the divider above actions. |



---

## FAB Menu


The m3e-fab-menu component presents a dynamic menu of related actions, elegantly revealed from a
        floating action button (FAB). See FAB for more information on using
        floating action buttons.

```javascript
import "@m3e/web/fab-menu";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Anatomy

The m3e-fab-menu is used in conjunction with a m3e-fab to create a menu opened when a
        FAB is activated.

```html
<m3e-fab variant="primary" size="large">
  <m3e-fab-menu-trigger for="fabmenu">
    <m3e-icon name="edit"></m3e-icon>
  </m3e-fab-menu-trigger>
</m3e-fab>
<m3e-fab-menu id="fabmenu" variant="primary">
  <m3e-fab-menu-item>
    <m3e-icon slot="icon" name="email" filled></m3e-icon>
    Email
  </m3e-fab-menu-item>
  <m3e-fab-menu-item>
    <m3e-icon slot="icon" name="chat" filled></m3e-icon>
    Message
  </m3e-fab-menu-item>
  <m3e-fab-menu-item>
    <m3e-icon slot="icon" name="folder" filled></m3e-icon>
    Folder
  </m3e-fab-menu-item>
</m3e-fab-menu>
```

#### Variants

The m3e-fab-menu supports three appearance variants: primary (default),
        secondary, and tertiary. Use the variant attribute to change the
        appearance.

```html
<m3e-fab variant="secondary" size="large">
  <m3e-fab-menu-trigger for="fabmenu">
    <m3e-icon name="edit"></m3e-icon>
  </m3e-fab-menu-trigger>
</m3e-fab>
<m3e-fab-menu id="fabmenu" variant="secondary">
  <!-- Items omitted for brevity -->
</m3e-fab-menu>
<!-- Other variants omitted for brevity -->
```

#### Icons

Use the icon slot of a m3e-fab-menu-item to present an icon before an item's label.
        While not required, the following example uses the m3e-icon component from
        @m3e/icon to present icons using Material Symbols. See
        Icon for more information.

```html
<m3e-fab-menu-item>
  <m3e-icon slot="icon" name="email" filled></m3e-icon>
  Email
</m3e-fab-menu-item>
```

#### Disabling

You can disable a m3e-fab-menu-item using the disabled attribute. In addition, if the
        m3e-fab is disabled, the m3e-fab-menu will not be opened on click.

```html
<m3e-fab-menu-item disabled>
  <m3e-icon slot="icon" name="email" filled></m3e-icon>
  Email
</m3e-fab-menu-item>
```

#### Links

Menu items can also behave like links by specifying a URL using the href attribute. You can also
        specify target, rel and download similar to native anchor tags.

```html
<m3e-fab-menu-item href="https://www.google.com" target="_blank">
  <m3e-icon slot="icon" name="open_in_new_window" filled></m3e-icon>
  Google
</m3e-fab-menu-item>
```

### Accessibility

FAB menus are given ARIA role="menu" and items are given role="menuitem" indicating
        that the menu behaves like a contextual action list.

The aria-controls attribute of the m3e-fab is assigned the ID of the menu and
        aria-haspopup="menu" indicates that the FAB will open a menu. In addition, the FAB's
        aria-expanded attribute reflects the opened state of the menu.

When href is specified for an item, the ARIA role does not change and continues to be
        menuitem. In addition, the component presents an internal anchor, hidden from assistive
        technologies, used to invoke native browser features such a context menu options and tooltips.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/fab-menu.js"></script>
```

You also need a module script for @m3e/fab due to being a dependency.

```html
<script type="module" src="/node_modules/@m3e/web/dist/fab.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/anchoring": "/node_modules/@m3e/web/dist/core-anchoring.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #fabTabIndex |  | `number | undefined` | `` |  |
| #trigger |  | `HTMLElement | undefined` | `` |  |
| #anchoringCleanup |  | `() => void | undefined` | `` |  |
| #listManager |  | `` | `` |  |
| #keyDownHandler |  | `` | `` |  |
| #documentClickHandler |  | `` | `` |  |
| #scrollController |  | `` | `new ScrollController(this, { target: null, callback: () => this.hide() })` |  |
| #toggleHandler |  | `` | `` |  |
| variant | variant | `FabMenuVariant` | `"primary"` | The appearance variant of the menu. |
| isOpen |  | `` | `` | Whether the menu is open. |
| formAssociated |  | `` | `formAssociated` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the contents of the menu. |

#### Events

| Name | Description |
| --- | --- |
| beforetoggle | Dispatched before the toggle state changes. |
| toggle | Dispatched after the toggle state has changed. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-fab-menu-spacing | `` | Vertical gap between menu items. |
| --m3e-fab-menu-max-width | `` | Maximum width of the menu. |
| --m3e-primary-fab-color | `` | Foreground color for primary variant items. |
| --m3e-primary-fab-container-color | `` | Container color for primary variant items. |
| --m3e-primary-fab-hover-color | `` | Hover background color for primary variant items. |
| --m3e-primary-fab-focus-color | `` | Focus background color for primary variant items. |
| --m3e-primary-fab-ripple-color | `` | Ripple color for primary variant items. |
| --m3e-secondary-fab-color | `` | Foreground color for secondary variant items. |
| --m3e-secondary-fab-container-color | `` | Container color for secondary variant items. |
| --m3e-secondary-fab-hover-color | `` | Hover background color for secondary variant items. |
| --m3e-secondary-fab-focus-color | `` | Focus background color for secondary variant items. |
| --m3e-secondary-fab-ripple-color | `` | Ripple color for secondary variant items. |
| --m3e-tertiary-fab-color | `` | Foreground color for tertiary variant items. |
| --m3e-tertiary-fab-container-color | `` | Container color for tertiary variant items. |
| --m3e-tertiary-fab-hover-color | `` | Hover background color for tertiary variant items. |
| --m3e-tertiary-fab-focus-color | `` | Focus background color for tertiary variant items. |
| --m3e-tertiary-fab-ripple-color | `` | Ripple color for tertiary variant items. |



---

## FAB


The m3e-fab is a floating action button (FAB) used to present important actions.

```javascript
import "@m3e/web/fab";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Variants

There are seven FAB appearance variants: primary, primary-container (default),
        secondary, and secondary-container, tertiary,
        tertiary-container, and surface. Use the variant attribute to change the
        appearance.

```html
<m3e-fab variant="primary">
  <m3e-icon name="add"></m3e-icon>
</m3e-fab>
<!-- Additional variants omitted for brevity -->
```

#### Lowering

Use the lowered attribute to lower the elevation of a FAB to reduce emphasis. Lowering is supported
        for all appearance variants.

```html
<m3e-fab lowered variant="primary">
  <m3e-icon name="add"></m3e-icon>
</m3e-fab>
<!-- Additional variants omitted for brevity -->
```

#### Sizes

There are three size variants which can be used to add or remove emphasis:
        small, medium (default), and large. Use the size attribute
        to control a FAB's size.

```html
<m3e-fab size="small">
  <m3e-icon name="add"></m3e-icon>
</m3e-fab>
<!-- Additional variants omitted for brevity -->
```

#### Disabling

Use the disabled attribute to disable a FAB. By default, disabled FABs are not focusable with the
        keyboard. You can use the disabled-interactive attribute to support
        focusability of disabled controls
        to increase their discoverability.

```html
<m3e-fab disabled>
  <m3e-icon name="add"></m3e-icon>
</m3e-fab>
<m3e-fab disabled-interactive>
  <m3e-icon name="add"></m3e-icon>
</m3e-fab>
```

#### Extended FABs

Use the extended attribute and label slot to create an extended FAB.

```html
<m3e-fab extended size="small">
  <m3e-icon name="add"></m3e-icon>
  <span slot="label">Extended</span>
</m3e-fab>
<!-- Additional sizes omitted for brevity -->
```

#### Types

Use the type attribute to control the behavior of a FAB. By default, type is
        button. You can change this to submit or reset to submit or reset a
        parenting form when clicked. When submitting a form, you can use the name and
        value attributes to specify a value.

#### Links

FABs can also behave like links by specifying a URL using the href attribute. You can also specify
        target, rel and download similar to native anchor tags.

```html
<m3e-fab extended href="https://www.google.com" target="_blank">
  <m3e-icon name="open_in_new_window"></m3e-icon>
  <span slot="label">Google</span>
</m3e-fab>
```

### Accessibility

By default, FABs are given the ARIA role button, indicating they are clickable elements that
        trigger actions.

Unless extended, always provide an accessible label via aria-label or
        aria-labelledby for each FAB.

Slots have aria-hidden="true" to ensure icons are always hidden from assistive technologies.

When disabling using either the disabled or disabled-interactive attribute,
        aria-disabled="true" is used to convey to assistive technologies that the FAB is disabled. If
        disabled using disabled-interactive, tabindex is retained to convey that the FAB
        continues to be interactive.

When href is specified, the ARIA role link is used instead of button to
        convey the FAB provides an interactive reference to a resource. In addition, the component presents an internal
        anchor, hidden from assistive technologies, used to invoke native browser features such a context menu options
        and tooltips.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/fab.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| _base |  | `HTMLElement | undefined` | `` |  |
| _elevation |  | `M3eElevationElement | undefined` | `` |  |
| _focusRing |  | `M3eFocusRingElement | undefined` | `` |  |
| _stateLayer |  | `M3eStateLayerElement | undefined` | `` |  |
| _ripple |  | `M3eRippleElement | undefined` | `` |  |
| variant | variant | `FabVariant` | `"primary-container"` | The appearance variant of the button. |
| lowered | lowered | `boolean` | `false` | Whether to present a lowered elevation. |
| size | size | `FabSize` | `"medium"` | The size of the button. |
| extended | extended | `boolean` | `false` | Whether the button is extended to show the label. |
| #keyPressed |  | `boolean` | `false` |  |
| #keyDownHandler |  | `` | `` |  |
| #keyUpHandler |  | `` | `` |  |
| #focusOutHandler |  | `` | `` |  |
| [_clickHandler] |  | `` | `` |  |
| href | href | `string` | `""` | The URL to which the link button points. |
| target | target | `LinkTarget` | `""` | The target of the link button. |
| rel | rel | `string` | `""` | The relationship between the `target` of the link button and the document. |
| download | download | `string | null` | `null` | A value indicating whether the `target` of the link button will be downloaded, optionally specifying the new name of the file. |
| formAssociated |  | `boolean` | `true` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| name | name | `` | `` | The name of the element, submitted as a pair with the element's `value` as part of form data, when the element is used to submit a form. |
| value | value | `` | `` | The value associated with the element's name when it's submitted with form data. |
| type | type | `FormSubmitterType` | `"button"` | The type of the element. |
| [_tabindex] |  | `number` | `0` |  |
| [_suppressedEventHandler] |  | `` | `` |  |
| disabledInteractive | disabled-interactive | `boolean` | `false` | Whether the element is disabled and interactive. |
| disabled | disabled | `boolean` | `false` | Whether the element is disabled. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the icon of the button. |
| label | Renders the label of an extended button. |
| close-icon | Renders the close icon when used to open a FAB menu. |

#### Events

| Name | Description |
| --- | --- |
| click | Emitted when the element is clicked. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-fab-container-height | `` | Height of the FAB container for all size variants. |
| --m3e-fab-label-text-font-size | `` | Font size for the FAB label text for all size variants. |
| --m3e-fab-label-text-font-weight | `` | Font weight for the FAB label text for all size variants. |
| --m3e-fab-label-text-line-height | `` | Line height for the FAB label text for all size variants. |
| --m3e-fab-label-text-tracking | `` | Letter spacing (tracking) for the FAB label text for all size variants. |
| --m3e-fab-icon-size | `` | Icon size for the FAB for all size variants. |
| --m3e-fab-shape | `` | Border radius for the FAB for all size variants. |
| --m3e-fab-leading-space | `` | Leading space for the FAB for all size variants. |
| --m3e-fab-trailing-space | `` | Trailing space for the FAB for all size variants. |
| --m3e-fab-icon-label-space | `` | Space between icon and label for the FAB for all size variants. |
| --m3e-fab-small-container-height | `` | Height of the small FAB container. |
| --m3e-fab-small-label-text-font-size | `` | Font size for the small FAB label text. |
| --m3e-fab-small-label-text-font-weight | `` | Font weight for the small FAB label text. |
| --m3e-fab-small-label-text-line-height | `` | Line height for the small FAB label text. |
| --m3e-fab-small-label-text-tracking | `` | Letter spacing (tracking) for the small FAB label text. |
| --m3e-fab-small-icon-size | `` | Icon size for the small FAB. |
| --m3e-fab-small-shape | `` | Border radius for the small FAB. |
| --m3e-fab-small-leading-space | `` | Leading space for the small FAB. |
| --m3e-fab-small-trailing-space | `` | Trailing space for the small FAB. |
| --m3e-fab-small-icon-label-space | `` | Space between icon and label for the small FAB. |
| --m3e-fab-medium-container-height | `` | Height of the medium FAB container. |
| --m3e-fab-medium-label-text-font-size | `` | Font size for the medium FAB label text. |
| --m3e-fab-medium-label-text-font-weight | `` | Font weight for the medium FAB label text. |
| --m3e-fab-medium-label-text-line-height | `` | Line height for the medium FAB label text. |
| --m3e-fab-medium-label-text-tracking | `` | Letter spacing (tracking) for the medium FAB label text. |
| --m3e-fab-medium-icon-size | `` | Icon size for the medium FAB. |
| --m3e-fab-medium-shape | `` | Border radius for the medium FAB. |
| --m3e-fab-medium-leading-space | `` | Leading space for the medium FAB. |
| --m3e-fab-medium-trailing-space | `` | Trailing space for the medium FAB. |
| --m3e-fab-medium-icon-label-space | `` | Space between icon and label for the medium FAB. |
| --m3e-fab-large-container-height | `` | Height of the large FAB container. |
| --m3e-fab-large-label-text-font-size | `` | Font size for the large FAB label text. |
| --m3e-fab-large-label-text-font-weight | `` | Font weight for the large FAB label text. |
| --m3e-fab-large-label-text-line-height | `` | Line height for the large FAB label text. |
| --m3e-fab-large-label-text-tracking | `` | Letter spacing (tracking) for the large FAB label text. |
| --m3e-fab-large-icon-size | `` | Icon size for the large FAB. |
| --m3e-fab-large-shape | `` | Border radius for the large FAB. |
| --m3e-fab-large-leading-space | `` | Leading space for the large FAB. |
| --m3e-fab-large-trailing-space | `` | Trailing space for the large FAB. |
| --m3e-fab-large-icon-label-space | `` | Space between icon and label for the large FAB. |
| --m3e-fab-label-text-color | `` | Default label text color for FAB (all variants). |
| --m3e-fab-icon-color | `` | Default icon color for FAB (all variants). |
| --m3e-fab-container-color | `` | Default container background color for FAB (all variants). |
| --m3e-fab-container-elevation | `` | Resting elevation for FAB (all variants). |
| --m3e-fab-lowered-container-elevation | `` | Lowered resting elevation for FAB (all variants). |
| --m3e-fab-disabled-container-color | `` | Container background color when disabled (all variants). |
| --m3e-fab-disabled-container-opacity | `` | Opacity of container when disabled (all variants). |
| --m3e-fab-disabled-icon-color | `` | Icon color when disabled (all variants). |
| --m3e-fab-disabled-icon-opacity | `` | Icon opacity when disabled (all variants). |
| --m3e-fab-disabled-label-text-color | `` | Label text color when disabled (all variants). |
| --m3e-fab-disabled-label-text-opacity | `` | Label text opacity when disabled (all variants). |
| --m3e-fab-disabled-container-elevation | `` | Elevation when disabled (all variants). |
| --m3e-fab-lowered-disabled-container-elevation | `` | Lowered elevation when disabled (all variants). |
| --m3e-fab-hover-icon-color | `` | Icon color on hover (all variants). |
| --m3e-fab-hover-label-text-color | `` | Label text color on hover (all variants). |
| --m3e-fab-hover-state-layer-color | `` | State layer color on hover (all variants). |
| --m3e-fab-hover-state-layer-opacity | `` | State layer opacity on hover (all variants). |
| --m3e-fab-hover-container-elevation | `` | Elevation on hover (all variants). |
| --m3e-fab-lowered-hover-container-elevation | `` | Lowered elevation on hover (all variants). |
| --m3e-fab-focus-icon-color | `` | Icon color on focus (all variants). |
| --m3e-fab-focus-label-text-color | `` | Label text color on focus (all variants). |
| --m3e-fab-focus-state-layer-color | `` | State layer color on focus (all variants). |
| --m3e-fab-focus-state-layer-opacity | `` | State layer opacity on focus (all variants). |
| --m3e-fab-focus-container-elevation | `` | Elevation on focus (all variants). |
| --m3e-fab-lowered-focus-container-elevation | `` | Lowered elevation on focus (all variants). |
| --m3e-fab-pressed-icon-color | `` | Icon color on pressed (all variants). |
| --m3e-fab-pressed-label-text-color | `` | Label text color on pressed (all variants). |
| --m3e-fab-pressed-state-layer-color | `` | State layer color on pressed (all variants). |
| --m3e-fab-pressed-state-layer-opacity | `` | State layer opacity on pressed (all variants). |
| --m3e-fab-pressed-container-elevation | `` | Elevation on pressed (all variants). |
| --m3e-fab-lowered-pressed-container-elevation | `` | Lowered elevation on pressed (all variants). |
| --m3e-primary-fab-label-text-color | `` | Default label text color for primary FAB. |
| --m3e-primary-fab-icon-color | `` | Default icon color for primary FAB. |
| --m3e-primary-fab-container-color | `` | Default container background color for primary FAB. |
| --m3e-primary-fab-container-elevation | `` | Resting elevation for primary FAB. |
| --m3e-primary-fab-lowered-container-elevation | `` | Lowered resting elevation for primary FAB. |
| --m3e-primary-fab-disabled-container-color | `` | Container background color when disabled (primary). |
| --m3e-primary-fab-disabled-container-opacity | `` | Opacity of container when disabled (primary). |
| --m3e-primary-fab-disabled-icon-color | `` | Icon color when disabled (primary). |
| --m3e-primary-fab-disabled-icon-opacity | `` | Icon opacity when disabled (primary). |
| --m3e-primary-fab-disabled-label-text-color | `` | Label text color when disabled (primary). |
| --m3e-primary-fab-disabled-label-text-opacity | `` | Label text opacity when disabled (primary). |
| --m3e-primary-fab-disabled-container-elevation | `` | Elevation when disabled (primary). |
| --m3e-primary-fab-lowered-disabled-container-elevation | `` | Lowered elevation when disabled (primary). |
| --m3e-primary-fab-hover-icon-color | `` | Icon color on hover (primary). |
| --m3e-primary-fab-hover-label-text-color | `` | Label text color on hover (primary). |
| --m3e-primary-fab-hover-state-layer-color | `` | State layer color on hover (primary). |
| --m3e-primary-fab-hover-state-layer-opacity | `` | State layer opacity on hover (primary). |
| --m3e-primary-fab-hover-container-elevation | `` | Elevation on hover (primary). |
| --m3e-primary-fab-lowered-hover-container-elevation | `` | Lowered elevation on hover (primary). |
| --m3e-primary-fab-focus-icon-color | `` | Icon color on focus (primary). |
| --m3e-primary-fab-focus-label-text-color | `` | Label text color on focus (primary). |
| --m3e-primary-fab-focus-state-layer-color | `` | State layer color on focus (primary). |
| --m3e-primary-fab-focus-state-layer-opacity | `` | State layer opacity on focus (primary). |
| --m3e-primary-fab-focus-container-elevation | `` | Elevation on focus (primary). |
| --m3e-primary-fab-lowered-focus-container-elevation | `` | Lowered elevation on focus (primary). |
| --m3e-primary-fab-pressed-icon-color | `` | Icon color on pressed (primary). |
| --m3e-primary-fab-pressed-label-text-color | `` | Label text color on pressed (primary). |
| --m3e-primary-fab-pressed-state-layer-color | `` | State layer color on pressed (primary). |
| --m3e-primary-fab-pressed-state-layer-opacity | `` | State layer opacity on pressed (primary). |
| --m3e-primary-fab-pressed-container-elevation | `` | Elevation on pressed (primary). |
| --m3e-primary-fab-lowered-pressed-container-elevation | `` | Lowered elevation on pressed (primary). |
| --m3e-secondary-fab-label-text-color | `` | Default label text color for secondary FAB. |
| --m3e-secondary-fab-icon-color | `` | Default icon color for secondary FAB. |
| --m3e-secondary-fab-container-color | `` | Default container background color for secondary FAB. |
| --m3e-secondary-fab-container-elevation | `` | Resting elevation for secondary FAB. |
| --m3e-secondary-fab-lowered-container-elevation | `` | Lowered resting elevation for secondary FAB. |
| --m3e-secondary-fab-disabled-container-color | `` | Container background color when disabled (secondary). |
| --m3e-secondary-fab-disabled-container-opacity | `` | Opacity of container when disabled (secondary). |
| --m3e-secondary-fab-disabled-icon-color | `` | Icon color when disabled (secondary). |
| --m3e-secondary-fab-disabled-icon-opacity | `` | Icon opacity when disabled (secondary). |
| --m3e-secondary-fab-disabled-label-text-color | `` | Label text color when disabled (secondary). |
| --m3e-secondary-fab-disabled-label-text-opacity | `` | Label text opacity when disabled (secondary). |
| --m3e-secondary-fab-disabled-container-elevation | `` | Elevation when disabled (secondary). |
| --m3e-secondary-fab-lowered-disabled-container-elevation | `` | Lowered elevation when disabled (secondary). |
| --m3e-secondary-fab-hover-icon-color | `` | Icon color on hover (secondary). |
| --m3e-secondary-fab-hover-label-text-color | `` | Label text color on hover (secondary). |
| --m3e-secondary-fab-hover-state-layer-color | `` | State layer color on hover (secondary). |
| --m3e-secondary-fab-hover-state-layer-opacity | `` | State layer opacity on hover (secondary). |
| --m3e-secondary-fab-hover-container-elevation | `` | Elevation on hover (secondary). |
| --m3e-secondary-fab-lowered-hover-container-elevation | `` | Lowered elevation on hover (secondary). |
| --m3e-secondary-fab-focus-icon-color | `` | Icon color on focus (secondary). |
| --m3e-secondary-fab-focus-label-text-color | `` | Label text color on focus (secondary). |
| --m3e-secondary-fab-focus-state-layer-color | `` | State layer color on focus (secondary). |
| --m3e-secondary-fab-focus-state-layer-opacity | `` | State layer opacity on focus (secondary). |
| --m3e-secondary-fab-focus-container-elevation | `` | Elevation on focus (secondary). |
| --m3e-secondary-fab-lowered-focus-container-elevation | `` | Lowered elevation on focus (secondary). |
| --m3e-secondary-fab-pressed-icon-color | `` | Icon color on pressed (secondary). |
| --m3e-secondary-fab-pressed-label-text-color | `` | Label text color on pressed (secondary). |
| --m3e-secondary-fab-pressed-state-layer-color | `` | State layer color on pressed (secondary). |
| --m3e-secondary-fab-pressed-state-layer-opacity | `` | State layer opacity on pressed (secondary). |
| --m3e-secondary-fab-pressed-container-elevation | `` | Elevation on pressed (secondary). |
| --m3e-secondary-fab-lowered-pressed-container-elevation | `` | Lowered elevation on pressed (secondary). |
| --m3e-tertiary-fab-label-text-color | `` | Default label text color for tertiary FAB. |
| --m3e-tertiary-fab-icon-color | `` | Default icon color for tertiary FAB. |
| --m3e-tertiary-fab-container-color | `` | Default container background color for tertiary FAB. |
| --m3e-tertiary-fab-container-elevation | `` | Resting elevation for tertiary FAB. |
| --m3e-tertiary-fab-lowered-container-elevation | `` | Lowered resting elevation for tertiary FAB. |
| --m3e-tertiary-fab-disabled-container-color | `` | Container background color when disabled (tertiary). |
| --m3e-tertiary-fab-disabled-container-opacity | `` | Opacity of container when disabled (tertiary). |
| --m3e-tertiary-fab-disabled-icon-color | `` | Icon color when disabled (tertiary). |
| --m3e-tertiary-fab-disabled-icon-opacity | `` | Icon opacity when disabled (tertiary). |
| --m3e-tertiary-fab-disabled-label-text-color | `` | Label text color when disabled (tertiary). |
| --m3e-tertiary-fab-disabled-label-text-opacity | `` | Label text opacity when disabled (tertiary). |
| --m3e-tertiary-fab-disabled-container-elevation | `` | Elevation when disabled (tertiary). |
| --m3e-tertiary-fab-lowered-disabled-container-elevation | `` | Lowered elevation when disabled (tertiary). |
| --m3e-tertiary-fab-hover-icon-color | `` | Icon color on hover (tertiary). |
| --m3e-tertiary-fab-hover-label-text-color | `` | Label text color on hover (tertiary). |
| --m3e-tertiary-fab-hover-state-layer-color | `` | State layer color on hover (tertiary). |
| --m3e-tertiary-fab-hover-state-layer-opacity | `` | State layer opacity on hover (tertiary). |
| --m3e-tertiary-fab-hover-container-elevation | `` | Elevation on hover (tertiary). |
| --m3e-tertiary-fab-lowered-hover-container-elevation | `` | Lowered elevation on hover (tertiary). |
| --m3e-tertiary-fab-focus-icon-color | `` | Icon color on focus (tertiary). |
| --m3e-tertiary-fab-focus-label-text-color | `` | Label text color on focus (tertiary). |
| --m3e-tertiary-fab-focus-state-layer-color | `` | State layer color on focus (tertiary). |
| --m3e-tertiary-fab-focus-state-layer-opacity | `` | State layer opacity on focus (tertiary). |
| --m3e-tertiary-fab-focus-container-elevation | `` | Elevation on focus (tertiary). |
| --m3e-tertiary-fab-lowered-focus-container-elevation | `` | Lowered elevation on focus (tertiary). |
| --m3e-tertiary-fab-pressed-icon-color | `` | Icon color on pressed (tertiary). |
| --m3e-tertiary-fab-pressed-label-text-color | `` | Label text color on pressed (tertiary). |
| --m3e-tertiary-fab-pressed-state-layer-color | `` | State layer color on pressed (tertiary). |
| --m3e-tertiary-fab-pressed-state-layer-opacity | `` | State layer opacity on pressed (tertiary). |
| --m3e-tertiary-fab-pressed-container-elevation | `` | Elevation on pressed (tertiary). |
| --m3e-tertiary-fab-lowered-pressed-container-elevation | `` | Lowered elevation on pressed (tertiary). |
| --m3e-primary-container-fab-label-text-color | `` | Default label text color for primary-container FAB. |
| --m3e-primary-container-fab-icon-color | `` | Default icon color for primary-container FAB. |
| --m3e-primary-container-fab-container-color | `` | Default container background color for primary-container FAB. |
| --m3e-primary-container-fab-container-elevation | `` | Resting elevation for primary-container FAB. |
| --m3e-primary-container-fab-lowered-container-elevation | `` | Lowered resting elevation for primary-container FAB. |
| --m3e-primary-container-fab-disabled-container-color | `` | Container background color when disabled (primary-container). |
| --m3e-primary-container-fab-disabled-container-opacity | `` | Opacity of container when disabled (primary-container). |
| --m3e-primary-container-fab-disabled-icon-color | `` | Icon color when disabled (primary-container). |
| --m3e-primary-container-fab-disabled-icon-opacity | `` | Icon opacity when disabled (primary-container). |
| --m3e-primary-container-fab-disabled-label-text-color | `` | Label text color when disabled (primary-container). |
| --m3e-primary-container-fab-disabled-label-text-opacity | `` | Label text opacity when disabled (primary-container). |
| --m3e-primary-container-fab-disabled-container-elevation | `` | Elevation when disabled (primary-container). |
| --m3e-primary-container-fab-lowered-disabled-container-elevation | `` | Lowered elevation when disabled (primary-container). |
| --m3e-primary-container-fab-hover-icon-color | `` | Icon color on hover (primary-container). |
| --m3e-primary-container-fab-hover-label-text-color | `` | Label text color on hover (primary-container). |
| --m3e-primary-container-fab-hover-state-layer-color | `` | State layer color on hover (primary-container). |
| --m3e-primary-container-fab-hover-state-layer-opacity | `` | State layer opacity on hover (primary-container). |
| --m3e-primary-container-fab-hover-container-elevation | `` | Elevation on hover (primary-container). |
| --m3e-primary-container-fab-lowered-hover-container-elevation | `` | Lowered elevation on hover (primary-container). |
| --m3e-primary-container-fab-focus-icon-color | `` | Icon color on focus (primary-container). |
| --m3e-primary-container-fab-focus-label-text-color | `` | Label text color on focus (primary-container). |
| --m3e-primary-container-fab-focus-state-layer-color | `` | State layer color on focus (primary-container). |
| --m3e-primary-container-fab-focus-state-layer-opacity | `` | State layer opacity on focus (primary-container). |
| --m3e-primary-container-fab-focus-container-elevation | `` | Elevation on focus (primary-container). |
| --m3e-primary-container-fab-lowered-focus-container-elevation | `` | Lowered elevation on focus (primary-container). |
| --m3e-primary-container-fab-pressed-icon-color | `` | Icon color on pressed (primary-container). |
| --m3e-primary-container-fab-pressed-label-text-color | `` | Label text color on pressed (primary-container). |
| --m3e-primary-container-fab-pressed-state-layer-color | `` | State layer color on pressed (primary-container). |
| --m3e-primary-container-fab-pressed-state-layer-opacity | `` | State layer opacity on pressed (primary-container). |
| --m3e-primary-container-fab-pressed-container-elevation | `` | Elevation on pressed (primary-container). |
| --m3e-primary-container-fab-lowered-pressed-container-elevation | `` | Lowered elevation on pressed (primary-container). |
| --m3e-secondary-container-fab-label-text-color | `` | Default label text color for secondary-container FAB. |
| --m3e-secondary-container-fab-icon-color | `` | Default icon color for secondary-container FAB. |
| --m3e-secondary-container-fab-container-color | `` | Default container background color for secondary-container FAB. |
| --m3e-secondary-container-fab-container-elevation | `` | Resting elevation for secondary-container FAB. |
| --m3e-secondary-container-fab-lowered-container-elevation | `` | Lowered resting elevation for secondary-container FAB. |
| --m3e-secondary-container-fab-disabled-container-color | `` | Container background color when disabled (secondary-container). |
| --m3e-secondary-container-fab-disabled-container-opacity | `` | Opacity of container when disabled (secondary-container). |
| --m3e-secondary-container-fab-disabled-icon-color | `` | Icon color when disabled (secondary-container). |
| --m3e-secondary-container-fab-disabled-icon-opacity | `` | Icon opacity when disabled (secondary-container). |
| --m3e-secondary-container-fab-disabled-label-text-color | `` | Label text color when disabled (secondary-container). |
| --m3e-secondary-container-fab-disabled-label-text-opacity | `` | Label text opacity when disabled (secondary-container). |
| --m3e-secondary-container-fab-disabled-container-elevation | `` | Elevation when disabled (secondary-container). |
| --m3e-secondary-container-fab-lowered-disabled-container-elevation | `` | Lowered elevation when disabled (secondary-container). |
| --m3e-secondary-container-fab-hover-icon-color | `` | Icon color on hover (secondary-container). |
| --m3e-secondary-container-fab-hover-label-text-color | `` | Label text color on hover (secondary-container). |
| --m3e-secondary-container-fab-hover-state-layer-color | `` | State layer color on hover (secondary-container). |
| --m3e-secondary-container-fab-hover-state-layer-opacity | `` | State layer opacity on hover (secondary-container). |
| --m3e-secondary-container-fab-hover-container-elevation | `` | Elevation on hover (secondary-container). |
| --m3e-secondary-container-fab-lowered-hover-container-elevation | `` | Lowered elevation on hover (secondary-container). |
| --m3e-secondary-container-fab-focus-icon-color | `` | Icon color on focus (secondary-container). |
| --m3e-secondary-container-fab-focus-label-text-color | `` | Label text color on focus (secondary-container). |
| --m3e-secondary-container-fab-focus-state-layer-color | `` | State layer color on focus (secondary-container). |
| --m3e-secondary-container-fab-focus-state-layer-opacity | `` | State layer opacity on focus (secondary-container). |
| --m3e-secondary-container-fab-focus-container-elevation | `` | Elevation on focus (secondary-container). |
| --m3e-secondary-container-fab-lowered-focus-container-elevation | `` | Lowered elevation on focus (secondary-container). |
| --m3e-secondary-container-fab-pressed-icon-color | `` | Icon color on pressed (secondary-container). |
| --m3e-secondary-container-fab-pressed-label-text-color | `` | Label text color on pressed (secondary-container). |
| --m3e-secondary-container-fab-pressed-state-layer-color | `` | State layer color on pressed (secondary-container). |
| --m3e-secondary-container-fab-pressed-state-layer-opacity | `` | State layer opacity on pressed (secondary-container). |
| --m3e-secondary-container-fab-pressed-container-elevation | `` | Elevation on pressed (secondary-container). |
| --m3e-secondary-container-fab-lowered-pressed-container-elevation | `` | Lowered elevation on pressed (secondary-container). |
| --m3e-tertiary-container-fab-label-text-color | `` | Default label text color for tertiary-container FAB. |
| --m3e-tertiary-container-fab-icon-color | `` | Default icon color for tertiary-container FAB. |
| --m3e-tertiary-container-fab-container-color | `` | Default container background color for tertiary-container FAB. |
| --m3e-tertiary-container-fab-container-elevation | `` | Resting elevation for tertiary-container FAB. |
| --m3e-tertiary-container-fab-lowered-container-elevation | `` | Lowered resting elevation for tertiary-container FAB. |
| --m3e-tertiary-container-fab-disabled-container-color | `` | Container background color when disabled (tertiary-container). |
| --m3e-tertiary-container-fab-disabled-container-opacity | `` | Opacity of container when disabled (tertiary-container). |
| --m3e-tertiary-container-fab-disabled-icon-color | `` | Icon color when disabled (tertiary-container). |
| --m3e-tertiary-container-fab-disabled-icon-opacity | `` | Icon opacity when disabled (tertiary-container). |
| --m3e-tertiary-container-fab-disabled-label-text-color | `` | Label text color when disabled (tertiary-container). |
| --m3e-tertiary-container-fab-disabled-label-text-opacity | `` | Label text opacity when disabled (tertiary-container). |
| --m3e-tertiary-container-fab-disabled-container-elevation | `` | Elevation when disabled (tertiary-container). |
| --m3e-tertiary-container-fab-lowered-disabled-container-elevation | `` | Lowered elevation when disabled (tertiary-container). |
| --m3e-tertiary-container-fab-hover-icon-color | `` | Icon color on hover (tertiary-container). |
| --m3e-tertiary-container-fab-hover-label-text-color | `` | Label text color on hover (tertiary-container). |
| --m3e-tertiary-container-fab-hover-state-layer-color | `` | State layer color on hover (tertiary-container). |
| --m3e-tertiary-container-fab-hover-state-layer-opacity | `` | State layer opacity on hover (tertiary-container). |
| --m3e-tertiary-container-fab-hover-container-elevation | `` | Elevation on hover (tertiary-container). |
| --m3e-tertiary-container-fab-lowered-hover-container-elevation | `` | Lowered elevation on hover (tertiary-container). |
| --m3e-tertiary-container-fab-focus-icon-color | `` | Icon color on focus (tertiary-container). |
| --m3e-tertiary-container-fab-focus-label-text-color | `` | Label text color on focus (tertiary-container). |
| --m3e-tertiary-container-fab-focus-state-layer-color | `` | State layer color on focus (tertiary-container). |
| --m3e-tertiary-container-fab-focus-state-layer-opacity | `` | State layer opacity on focus (tertiary-container). |
| --m3e-tertiary-container-fab-focus-container-elevation | `` | Elevation on focus (tertiary-container). |
| --m3e-tertiary-container-fab-lowered-focus-container-elevation | `` | Lowered elevation on focus (tertiary-container). |
| --m3e-tertiary-container-fab-pressed-icon-color | `` | Icon color on pressed (tertiary-container). |
| --m3e-tertiary-container-fab-pressed-label-text-color | `` | Label text color on pressed (tertiary-container). |
| --m3e-tertiary-container-fab-pressed-state-layer-color | `` | State layer color on pressed (tertiary-container). |
| --m3e-tertiary-container-fab-pressed-state-layer-opacity | `` | State layer opacity on pressed (tertiary-container). |
| --m3e-tertiary-container-fab-pressed-container-elevation | `` | Elevation on pressed (tertiary-container). |
| --m3e-tertiary-container-fab-lowered-pressed-container-elevation | `` | Lowered elevation on pressed (tertiary-container). |
| --m3e-surface-fab-label-text-color | `` | Default label text color for surface FAB. |
| --m3e-surface-fab-icon-color | `` | Default icon color for surface FAB. |
| --m3e-surface-fab-container-color | `` | Default container background color for surface FAB. |
| --m3e-surface-fab-container-elevation | `` | Resting elevation for surface FAB. |
| --m3e-surface-fab-lowered-container-elevation | `` | Lowered resting elevation for surface FAB. |
| --m3e-surface-fab-lowered-container-color | `` | Lowered container background color for surface FAB. |
| --m3e-surface-fab-disabled-container-color | `` | Container background color when disabled (surface). |
| --m3e-surface-fab-disabled-container-opacity | `` | Opacity of container when disabled (surface). |
| --m3e-surface-fab-disabled-icon-color | `` | Icon color when disabled (surface). |
| --m3e-surface-fab-disabled-icon-opacity | `` | Icon opacity when disabled (surface). |
| --m3e-surface-fab-disabled-label-text-color | `` | Label text color when disabled (surface). |
| --m3e-surface-fab-disabled-label-text-opacity | `` | Label text opacity when disabled (surface). |
| --m3e-surface-fab-disabled-container-elevation | `` | Elevation when disabled (surface). |
| --m3e-surface-fab-lowered-disabled-container-elevation | `` | Lowered elevation when disabled (surface). |
| --m3e-surface-fab-hover-icon-color | `` | Icon color on hover (surface). |
| --m3e-surface-fab-hover-label-text-color | `` | Label text color on hover (surface). |
| --m3e-surface-fab-hover-state-layer-color | `` | State layer color on hover (surface). |
| --m3e-surface-fab-hover-state-layer-opacity | `` | State layer opacity on hover (surface). |
| --m3e-surface-fab-hover-container-elevation | `` | Elevation on hover (surface). |
| --m3e-surface-fab-lowered-hover-container-elevation | `` | Lowered elevation on hover (surface). |
| --m3e-surface-fab-focus-icon-color | `` | Icon color on focus (surface). |
| --m3e-surface-fab-focus-label-text-color | `` | Label text color on focus (surface). |
| --m3e-surface-fab-focus-state-layer-color | `` | State layer color on focus (surface). |
| --m3e-surface-fab-focus-state-layer-opacity | `` | State layer opacity on focus (surface). |
| --m3e-surface-fab-focus-container-elevation | `` | Elevation on focus (surface). |
| --m3e-surface-fab-lowered-focus-container-elevation | `` | Lowered elevation on focus (surface). |
| --m3e-surface-fab-pressed-icon-color | `` | Icon color on pressed (surface). |
| --m3e-surface-fab-pressed-label-text-color | `` | Label text color on pressed (surface). |
| --m3e-surface-fab-pressed-state-layer-color | `` | State layer color on pressed (surface). |
| --m3e-surface-fab-pressed-state-layer-opacity | `` | State layer opacity on pressed (surface). |
| --m3e-surface-fab-pressed-container-elevation | `` | Elevation on pressed (surface). |
| --m3e-surface-fab-lowered-pressed-container-elevation | `` | Lowered elevation on pressed (surface). |



---

## Form Field


The m3e-form-field is a container for form controls that applies Material Design styling and
        behavior. Supported controls include: input, select, textarea, and
        m3e-input-chip-set.

```javascript
import "@m3e/web/form-field";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Variants

There are two form field appearance variants: outlined (default) and filled. Use the
        variant attribute to change the appearance.

```html
<m3e-form-field variant="outlined">
  <label slot="label" for="fld">Outlined</label>
  <input id="fld" />
</m3e-form-field>
<!-- Additional variants omitted for brevity -->
```

#### Float label

When a form field's control is empty, the label is presented over the control instead of above. You can change
        this behavior using the
        float-label attribute. Supported values include always and
        auto (default).

```html
<m3e-form-field float-label="always">
  <label slot="label" for="fld">Always float label</label>
  <input id="fld" />
</m3e-form-field>
```

#### Hint labels

Hint labels are additional descriptive text that appear in a field's subscript. Use the
        hint slot to specify a hint. By default, a field's subscript is hidden until focused or when a
        field is invalid. Use the hide-subscript attribute to control this behavior. Supported values
        include: always, auto (default), and never. Using
        always will remove the space reserved for a field's subscript.

The following example illustrates use of the hint slot with hide-subscript set to
        never.

```html
<m3e-form-field hide-subscript="never">
  <label slot="label" for="fld">Field w/ hint</label>
  <input id="fld" />
  <span slot="hint">Hint text</span>
</m3e-form-field>
```

#### Error messages

Errors are hidden by default and only become visible after the user has interacted with the field—such as
        focusing and then blurring—or after the parent form has been submitted. This behavior ensures that validation
        feedback is contextually relevant and non-intrusive, appearing only when the user is likely to expect it.

When an error message is shown, it occupies the same subscript region beneath the field that is normally used
        for the hint label. To prevent visual overlap and maintain clarity, the hint is automatically hidden whenever an
        error is displayed.

```html
<m3e-form-field>
  <label slot="label" for="fld5">Required field</label>
  <input id="fld5" required />
  <span slot="hint">Hint text</span>
</m3e-form-field>
```

By default, the validation message of a field's control is presented in a field's subscript. You can specify
        custom error messages using the error slot.

```html
<m3e-form-field>
  <label slot="label" for="fld">Required field</label>
  <input id="fld" required />
  <span slot="hint">Hint text</span>
  <span slot="error">Custom error message</span>
</m3e-form-field>
```

#### Hiding the required marker

By default, required fields will present a marker next to the field's label. Use the
        hide-required-marker attribute to remove it.

```html
<m3e-form-field hide-required-marker>
  <label slot="label" for="fld">Required field</label>
  <input id="fld" required />
</m3e-form-field>
```

#### Prefix and suffix

Content can be included before or after the field's control to serve as a prefix or suffix. This content is
        rendered inside the same visual container that wraps the form control, ensuring consistent alignment, spacing,
        and styling.

Use the prefix and suffix slots for icons and buttons. For textual content, use the
        prefix-text and suffix-text slots.

```html
<m3e-form-field>
  <label slot="label" for="fld">Amount</label>
  <span slot="prefix-text">$</span>
  <input id="fld" type="number" placeholder="0" />
  <span slot="suffix-text">.00</span>
  <m3e-icon-button slot="suffix">
    <m3e-icon name="clear"></m3e-icon>
  </m3e-icon-button>
</m3e-form-field>
```

### Accessibility

The m3e-form-field will hide hint labels and error messages from the accessibility tree and use a
        visually hidden element to present them to assistive technologies. Their IDs are added to the
        aria-describedby attribute of the field's control.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/form-field.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #control |  | `FormFieldControl | null` | `null` |  |
| #removeValueInterceptor |  | `() => void | undefined` | `` |  |
| #formResetHandler |  | `` | `` |  |
| #controlInvalidHandler |  | `` | `` |  |
| #controlMutationController |  | `` | `new MutationController(this, { target: null, config: { attributeFilter: ["disabled", "readonly", "required"] }, callback: () => this.notifyControlStateChange(), })` |  |
| #resizeController |  | `` | `new ResizeController(this, { target: null, callback: () => this.#handlePrefixResize(), })` |  |
| #focusController |  | `` | `new FocusController(this, { target: null, callback: (focused) => { focused = focused && !(this.#control?.disabled ?? true); setCustomState(this, "-no-animate", false); this.#focused = focused; if (focused) { setCustomState(this, "-float-label", true); } else { this._invalid = !(this.#control?.checkValidity?.() ?? true); this.notifyControlStateChange(); } }, })` |  |
| _base |  | `HTMLElement` | `` |  |
| _prefix |  | `HTMLElement` | `` |  |
| _error |  | `HTMLElement` | `` |  |
| _hint |  | `HTMLElement` | `` |  |
| #hintMutationController |  | `` | `new MutationController(this, { target: null, config: { childList: true, subtree: true }, callback: () => this.#handleHintChange(), })` |  |
| #errorMutationController |  | `` | `new MutationController(this, { target: null, config: { childList: true, subtree: true }, callback: () => this.#handleErrorChange(), })` |  |
| #pressedController |  | `` | `new PressedController(this, { target: null, callback: (pressed) => setCustomState(this, "-pressed", pressed && !(this.#control?.disabled ?? true)), })` |  |
| #focused |  | `boolean` | `false` |  |
| _pseudoLabel |  | `string` | `""` |  |
| _required |  | `boolean` | `false` |  |
| _invalid |  | `boolean` | `false` |  |
| _validationMessage |  | `string` | `""` |  |
| #hintText |  | `string` | `""` |  |
| #errorText |  | `string` | `""` |  |
| #shouldFloatLabel |  | `boolean` | `` |  |
| menuAnchor |  | `` | `` | A reference to the element used to anchor dropdown menus. |
| control |  | `` | `` | A reference to the hosted form field control. |
| variant | variant | `FormFieldVariant` | `"outlined"` | The appearance variant of the field. |
| hideRequiredMarker | hide-required-marker | `boolean` | `false` | Whether the required marker should be hidden. |
| hideSubscript | hide-subscript | `HideSubscriptType` | `"auto"` | Whether subscript content is hidden. |
| floatLabel | float-label | `FloatLabelType` | `"auto"` | Specifies whether the label should float always or only when necessary. |
| [_wasConnected] |  | `boolean` | `false` |  |
| formAssociated |  | `` | `formAssociated` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the control of the field. |
| prefix | Renders content before the fields's control. |
| prefix-text | Renders text before the fields's control. |
| suffix | Renders content after the fields's control. |
| suffix-text | Renders text after the fields's control. |
| hint | Renders hint text in the fields's subscript, when the control is valid. |
| error | Renders error text in the fields's subscript, when the control is invalid. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-form-field-font-size | `` | Font size for the form field container text. |
| --m3e-form-field-font-weight | `` | Font weight for the form field container text. |
| --m3e-form-field-line-height | `` | Line height for the form field container text. |
| --m3e-form-field-tracking | `` | Letter spacing for the form field container text. |
| --m3e-form-field-label-font-size | `` | Font size for the floating label. |
| --m3e-form-field-label-font-weight | `` | Font weight for the floating label. |
| --m3e-form-field-label-line-height | `` | Line height for the floating label. |
| --m3e-form-field-label-tracking | `` | Letter spacing for the floating label. |
| --m3e-form-field-subscript-font-size | `` | Font size for hint and error text. |
| --m3e-form-field-subscript-font-weight | `` | Font weight for hint and error text. |
| --m3e-form-field-subscript-line-height | `` | Line height for hint and error text. |
| --m3e-form-field-subscript-tracking | `` | Letter spacing for hint and error text. |
| --m3e-form-field-color | `` | Text color for the form field container. |
| --m3e-form-field-subscript-color | `` | Color for hint and error text. |
| --m3e-form-field-invalid-color | `` | Color used when the control is invalid. |
| --m3e-form-field-focused-outline-color | `` | Outline color when focused. |
| --m3e-form-field-focused-color | `` | Label color when focused. |
| --m3e-form-field-outline-color | `` | Outline color in outlined variant. |
| --m3e-form-field-container-color | `` | Background color in filled variant. |
| --m3e-form-field-hover-container-color | `` | Hover background color in filled variant. |
| --m3e-form-field-width | `` | Width of the form field container. |
| --m3e-form-field-icon-size | `` | Size of prefix and suffix icons. |
| --m3e-outlined-form-field-container-shape | `` | Corner radius for outlined container. |
| --m3e-form-field-container-shape | `` | Corner radius for filled container. |
| --m3e-form-field-hover-container-opacity | `` | Opacity for hover background in filled variant. |
| --m3e-form-field-disabled-opacity | `` | Opacity for disabled text. |
| --m3e-form-field-disabled-container-opacity | `` | Opacity for disabled container background. |



---

## Heading


The m3e-heading component provides expressive, accessible headings for pages and sections

```javascript
import "@m3e/web/heading";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Typescale variants and sizes

The m3e-heading supports five variants: display (default), headline,
        title, and label. It supports three size variants: large,
        medium (default) and small. Use the variant and
        size attributes to change the typescale of a heading.

```html
<m3e-heading variant="display" size="large">Display Large</m3e-heading>
<m3e-heading variant="display" size="medium">Display Medium</m3e-heading>
<m3e-heading variant="display" size="small">Display Small</m3e-heading>
<!-- Additional variants omitted for brevity -->
```

#### Emphasized typescale

Use the emphasized attribute to control whether a heading's typescale is emphasized.

```html
<m3e-heading variant="display" size="large" emphasized>Display Large</m3e-heading>
<m3e-heading variant="display" size="medium" emphasized>Display Medium</m3e-heading>
<m3e-heading variant="display" size="small" emphasized>Display Small</m3e-heading>
<!-- Additional variants omitted for brevity -->
```

### Accessibility

By default, headings are not given an ARIA role, indicating that they are treated as neutral, non-semantic
        elements in the accessibility tree unless explicitly referenced or annotated.

Use the level attribute to control whether a heading adopts the ARIA
        role="heading" and aria-level attributes. When level is set,
        role="heading" is applied and aria-level reflects the attribute's value. Supported
        values range from 1 to 6, aligning with semantic heading levels.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/heading.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| emphasized | emphasized | `boolean` | `false` | Whether the heading uses an emphasized typescale. |
| variant | variant | `HeadingVariant` | `"display"` | The appearance variant of the heading. |
| size | size | `HeadingSize` | `"medium"` | The size of the heading. |
| level | level | `HeadingLevel | undefined` | `undefined` | The accessibility level of the heading. |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the content of the heading. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --md-sys-typescale-display-large-font-size | `` | Font size for Display Large text, ideal for hero headlines |
| --md-sys-typescale-display-large-font-weight | `` | Font weight for Display Large text |
| --md-sys-typescale-display-large-tracking | `` | Letter spacing for Display Large text |
| --md-sys-typescale-display-large-line-height | `` | Line height for Display Large text |
| --md-sys-typescale-display-medium-font-size | `` | Font size for Display Medium text |
| --md-sys-typescale-display-medium-font-weight | `` | Font weight for Display Medium text |
| --md-sys-typescale-display-medium-tracking | `` | Letter spacing for Display Medium text |
| --md-sys-typescale-display-medium-line-height | `` | Line height for Display Medium text |
| --md-sys-typescale-display-small-font-size | `` | Font size for Display Small text |
| --md-sys-typescale-display-small-font-weight | `` | Font weight for Display Small text |
| --md-sys-typescale-display-small-tracking | `` | Letter spacing for Display Small text |
| --md-sys-typescale-display-small-line-height | `` | Line height for Display Small text |
| --md-sys-typescale-headline-large-font-size | `` | Font size for Headline Large text |
| --md-sys-typescale-headline-large-font-weight | `` | Font weight for Headline Large text |
| --md-sys-typescale-headline-large-tracking | `` | Letter spacing for Headline Large text |
| --md-sys-typescale-headline-large-line-height | `` | Line height for Headline Large text |
| --md-sys-typescale-headline-medium-font-size | `` | Font size for Headline Medium text |
| --md-sys-typescale-headline-medium-font-weight | `` | Font weight for Headline Medium text |
| --md-sys-typescale-headline-medium-tracking | `` | Letter spacing for Headline Medium text |
| --md-sys-typescale-headline-medium-line-height | `` | Line height for Headline Medium text |
| --md-sys-typescale-headline-small-font-size | `` | Font size for Headline Small text |
| --md-sys-typescale-headline-small-font-weight | `` | Font weight for Headline Small text |
| --md-sys-typescale-headline-small-tracking | `` | Letter spacing for Headline Small text |
| --md-sys-typescale-headline-small-line-height | `` | Line height for Headline Small text |
| --md-sys-typescale-title-large-font-size | `` | Font size for Title Large text |
| --md-sys-typescale-title-large-font-weight | `` | Font weight for Title Large text |
| --md-sys-typescale-title-large-tracking | `` | Letter spacing for Title Large text |
| --md-sys-typescale-title-large-line-height | `` | Line height for Title Large text |
| --md-sys-typescale-title-medium-font-size | `` | Font size for Title Medium text |
| --md-sys-typescale-title-medium-font-weight | `` | Font weight for Title Medium text |
| --md-sys-typescale-title-medium-tracking | `` | Letter spacing for Title Medium text |
| --md-sys-typescale-title-medium-line-height | `` | Line height for Title Medium text |
| --md-sys-typescale-title-small-font-size | `` | Font size for Title Small text |
| --md-sys-typescale-title-small-font-weight | `` | Font weight for Title Small text |
| --md-sys-typescale-title-small-tracking | `` | Letter spacing for Title Small text |
| --md-sys-typescale-title-small-line-height | `` | Line height for Title Small text |
| --md-sys-typescale-label-large-font-size | `` | Font size for Label Large text |
| --md-sys-typescale-label-large-font-weight | `` | Font weight for Label Large text |
| --md-sys-typescale-label-large-tracking | `` | Letter spacing for Label Large text |
| --md-sys-typescale-label-large-line-height | `` | Line height for Label Large text |
| --md-sys-typescale-label-medium-font-size | `` | Font size for Label Medium text |
| --md-sys-typescale-label-medium-font-weight | `` | Font weight for Label Medium text |
| --md-sys-typescale-label-medium-tracking | `` | Letter spacing for Label Medium text |
| --md-sys-typescale-label-medium-line-height | `` | Line height for Label Medium text |
| --md-sys-typescale-label-small-font-size | `` | Font size for Label Small text |
| --md-sys-typescale-label-small-font-weight | `` | Font weight for Label Small text |
| --md-sys-typescale-label-small-tracking | `` | Letter spacing for Label Small text |
| --md-sys-typescale-label-small-line-height | `` | Line height for Label Small text |
| --md-sys-typescale-emphasized-display-large-font-size | `` | Font size for emphasized Display Large text |
| --md-sys-typescale-emphasized-display-large-font-weight | `` | Font weight for emphasized Display Large text |
| --md-sys-typescale-emphasized-display-large-tracking | `` | Letter spacing for emphasized Display Large text |
| --md-sys-typescale-emphasized-display-large-line-height | `` | Line height for emphasized Display Large text |
| --md-sys-typescale-emphasized-display-medium-font-size | `` | Font size for emphasized Display Medium text |
| --md-sys-typescale-emphasized-display-medium-font-weight | `` | Font weight for emphasized Display Medium text |
| --md-sys-typescale-emphasized-display-medium-tracking | `` | Letter spacing for emphasized Display Medium text |
| --md-sys-typescale-emphasized-display-medium-line-height | `` | Line height for emphasized Display Medium text |
| --md-sys-typescale-emphasized-display-small-font-size | `` | Font size for emphasized Display Small text |
| --md-sys-typescale-emphasized-display-small-font-weight | `` | Font weight for emphasized Display Small text |
| --md-sys-typescale-emphasized-display-small-tracking | `` | Letter spacing for emphasized Display Small text |
| --md-sys-typescale-emphasized-display-small-line-height | `` | Line height for emphasized Display Small text |
| --md-sys-typescale-emphasized-headline-large-font-size | `` | Font size for emphasized Headline Large text |
| --md-sys-typescale-emphasized-headline-large-font-weight | `` | Font weight for emphasized Headline Large text |
| --md-sys-typescale-emphasized-headline-large-tracking | `` | Letter spacing for emphasized Headline Large text |
| --md-sys-typescale-emphasized-headline-large-line-height | `` | Line height for emphasized Headline Large text |
| --md-sys-typescale-emphasized-headline-medium-font-size | `` | Font size for emphasized Headline Medium text |
| --md-sys-typescale-emphasized-headline-medium-font-weight | `` | Font weight for emphasized Headline Medium text |
| --md-sys-typescale-emphasized-headline-medium-tracking | `` | Letter spacing for emphasized Headline Medium text |
| --md-sys-typescale-emphasized-headline-medium-line-height | `` | Line height for emphasized Headline Medium text |
| --md-sys-typescale-emphasized-headline-small-font-size | `` | Font size for emphasized Headline Small text |
| --md-sys-typescale-emphasized-headline-small-font-weight | `` | Font weight for emphasized Headline Small text |
| --md-sys-typescale-emphasized-headline-small-tracking | `` | Letter spacing for emphasized Headline Small text |
| --md-sys-typescale-emphasized-headline-small-line-height | `` | Line height for emphasized Headline Small text |
| --md-sys-typescale-emphasized-title-large-font-size | `` | Font size for emphasized Title Large text |
| --md-sys-typescale-emphasized-title-large-font-weight | `` | Font weight for emphasized Title Large text |
| --md-sys-typescale-emphasized-title-large-tracking | `` | Letter spacing for emphasized Title Large text |
| --md-sys-typescale-emphasized-title-large-line-height | `` | Line height for emphasized Title Large text |
| --md-sys-typescale-emphasized-title-medium-font-size | `` | Font size for emphasized Title Medium text |
| --md-sys-typescale-emphasized-title-medium-font-weight | `` | Font weight for emphasized Title Medium text |
| --md-sys-typescale-emphasized-title-medium-tracking | `` | Letter spacing for emphasized Title Medium text |
| --md-sys-typescale-emphasized-title-medium-line-height | `` | Line height for emphasized Title Medium text |
| --md-sys-typescale-emphasized-title-small-font-size | `` | Font size for emphasized Title Small text |
| --md-sys-typescale-emphasized-title-small-font-weight | `` | Font weight for emphasized Title Small text |
| --md-sys-typescale-emphasized-title-small-tracking | `` | Letter spacing for emphasized Title Small text |
| --md-sys-typescale-emphasized-title-small-line-height | `` | Line height for emphasized Title Small text |
| --md-sys-typescale-emphasized-label-large-font-size | `` | Font size for emphasized Label Large text |
| --md-sys-typescale-emphasized-label-large-font-weight | `` | Font weight for emphasized Label Large text |
| --md-sys-typescale-emphasized-label-large-tracking | `` | Letter spacing for emphasized Label Large text |
| --md-sys-typescale-emphasized-label-large-line-height | `` | Line height for emphasized Label Large text |
| --md-sys-typescale-emphasized-label-medium-font-size | `` | Font size for emphasized Label Medium text |
| --md-sys-typescale-emphasized-label-medium-font-weight | `` | Font weight for emphasized Label Medium text |
| --md-sys-typescale-emphasized-label-medium-tracking | `` | Letter spacing for emphasized Label Medium text |
| --md-sys-typescale-emphasized-label-medium-line-height | `` | Line height for emphasized Label Medium text |
| --md-sys-typescale-emphasized-label-small-font-size | `` | Font size for emphasized Label Small text |
| --md-sys-typescale-emphasized-label-small-font-weight | `` | Font weight for emphasized Label Small text |
| --md-sys-typescale-emphasized-label-small-tracking | `` | Letter spacing for emphasized Label Small text |
| --md-sys-typescale-emphasized-label-small-line-height | `` | Line height for emphasized Label Small text |



---

## Icon Button


The m3e-icon-button component is an icon button users interact with to perform a supplementary
        action.

```javascript
import "@m3e/web/icon-button";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Variants

There are four icon button appearance variants: filled, tonal, outlined,
        and standard (default). Use the variant attribute to change the appearance.

```html
<m3e-icon-button variant="filled">
    <m3e-icon name="check"></m3e-icon>
</m3e-icon-button>
<!-- Additional variants omitted for brevity -->
```

#### Shapes

Icon buttons can come in two shapes: rounded (default) or square. Use the
        shape attribute to control the shape of a button.

```html
<m3e-icon-button variant="filled" shape="square">
    <m3e-icon name="check"></m3e-icon>
</m3e-icon-button>
<!-- Additional variants omitted for brevity -->
```

#### Sizes

There are five size variants which can be used to add or remove emphasis:
        extra-small, small (default), medium, large, and
        extra-large. Use the size attribute to control an icon button's size.

```html
<m3e-icon-button variant="tonal" size="extra-small">
    <m3e-icon name="add"></m3e-icon>
</m3e-icon-button>
<!-- Additional sizes omitted for brevity -->
```

#### Widths

There are three width variants which can be used to add or remove emphasis: default (default),
        narrow, and wide. Use the width attribute to control an icon button's
        width.

```html
<m3e-icon-button variant="tonal" width="narrow">
  <m3e-icon name="add"></m3e-icon>
</m3e-icon-button>
<m3e-icon-button variant="tonal" width="wide">
  <m3e-icon name="add"></m3e-icon>
</m3e-icon-button>
```

#### Toggle

Use the toggle attribute to control whether an icon button can be used for binary selection and the
        selected attribute to control the selected state. When clicked, a cancellable
        input event is emitted followed by a change event. To cancel selection change, call
        preventDefault during input.

```html
<m3e-icon-button variant="filled" toggle>
    <m3e-icon name="check"></m3e-icon>
</m3e-icon-button>
<!-- Additional variants omitted for brevity -->
```

You can also change the icon presented for a selected toggle button using the selected slot.

```html
<m3e-icon-button variant="tonal" toggle>
  <m3e-icon name="close"></m3e-icon>
  <m3e-icon slot="selected" name="check"></m3e-icon>
</m3e-icon-button>
```

When selected, icon buttons change shape. Rounded buttons become square and square buttons become rounded. The
        following illustrates the selected states for both rounded and square icon buttons.

#### Disabling

Use the disabled attribute to disable an icon button. By default, disabled icon buttons are not
        focusable with the keyboard. You can use the disabled-interactive attribute to support
        focusability of disabled controls
        to increase their discoverability.

```html
<m3e-icon-button variant="filled" disabled>
  <m3e-icon name="check"></m3e-icon>
</m3e-icon-button>
<m3e-icon-button variant="filled" disabled-interactive>
  <m3e-icon name="check"></m3e-icon>
</m3e-icon-button>
```

#### Types

Use the type attribute to control the behavior of an icon button. By default, type is
        button. You can change this to submit or reset to submit or reset a
        parenting form when clicked. When submitting a form, you can use the name and
        value attributes to specify a value.

#### Links

Icon buttons can also behave like links by specifying a URL using the href attribute. You can also
        specify target, rel and download similar to native anchor tags.

```html
<m3e-icon-button variant="tonal" href="https://www.google.com" target="_blank">
  <m3e-icon name="open_in_new_window"></m3e-icon>
</m3e-icon-button>
```

### Accessibility

By default, icon buttons are given the ARIA role button, indicating they are clickable elements
        that trigger actions.

Always provide an accessible label via aria-label or aria-labelledby for each icon
        button.

Slots have aria-hidden="true" to ensure icons are always hidden from assistive technologies.

When disabling using either the disabled or disabled-interactive attribute,
        aria-disabled="true" is used to convey to assistive technologies that the icon button is disabled.
        If disabled using disabled-interactive, tabindex is retained to convey that the icon
        button continues to be interactive.

When href is specified, the ARIA role link is used instead of button to
        convey the icon button provides an interactive reference to a resource. In addition, the component presents an
        internal anchor, hidden from assistive technologies, used to invoke native browser features such a context menu
        options and tooltips.

For toggle icon buttons, aria-pressed is used to convey the selected state, even when disabled.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/icon-button.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| _base |  | `HTMLElement | undefined` | `` |  |
| _elevation |  | `M3eElevationElement | undefined` | `` |  |
| _focusRing |  | `M3eFocusRingElement | undefined` | `` |  |
| _stateLayer |  | `M3eStateLayerElement | undefined` | `` |  |
| _ripple |  | `M3eRippleElement | undefined` | `` |  |
| #clickHandler |  | `` | `` |  |
| variant | variant | `IconButtonVariant` | `"standard"` | The appearance variant of the button. |
| shape | shape | `IconButtonShape` | `"rounded"` | The shape of the button. |
| size | size | `IconButtonSize` | `"small"` | The size of the button. |
| width | width | `IconButtonWidth` | `"default"` | The width of the button. |
| toggle | toggle | `boolean` | `false` | Whether the button will toggle between selected and unselected states. |
| selected | selected | `boolean` | `false` | Whether the toggle button is selected. |
| grouped |  | `` | `` | Whether the button is contained by a button group. |
| #keyPressed |  | `boolean` | `false` |  |
| #keyDownHandler |  | `` | `` |  |
| #keyUpHandler |  | `` | `` |  |
| #focusOutHandler |  | `` | `` |  |
| [_clickHandler] |  | `` | `` |  |
| href | href | `string` | `""` | The URL to which the link button points. |
| target | target | `LinkTarget` | `""` | The target of the link button. |
| rel | rel | `string` | `""` | The relationship between the `target` of the link button and the document. |
| download | download | `string | null` | `null` | A value indicating whether the `target` of the link button will be downloaded, optionally specifying the new name of the file. |
| formAssociated |  | `boolean` | `true` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| name | name | `` | `` | The name of the element, submitted as a pair with the element's `value` as part of form data, when the element is used to submit a form. |
| value | value | `` | `` | The value associated with the element's name when it's submitted with form data. |
| type | type | `FormSubmitterType` | `"button"` | The type of the element. |
| [_tabindex] |  | `number` | `0` |  |
| [_suppressedEventHandler] |  | `` | `` |  |
| disabledInteractive | disabled-interactive | `boolean` | `false` | Whether the element is disabled and interactive. |
| disabled | disabled | `boolean` | `false` | Whether the element is disabled. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the icon of the button. |
| selected | Renders an icon, when selected. |

#### Events

| Name | Description |
| --- | --- |
| input | Dispatched when a toggle button's selected state changes. |
| change | Dispatched when a toggle button's selected state changes. |
| click | Emitted when the element is clicked. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-icon-button-container-height | `` | Height of the container for all size variants. |
| --m3e-icon-button-outline-thickness | `` | Outline thickness for all size variants. |
| --m3e-icon-button-icon-size | `` | Icon size for all size variants. |
| --m3e-icon-button-shape-round | `` | Corner radius for all round size variants. |
| --m3e-icon-button-shape-square | `` | Corner radius for all square size variants. |
| --m3e-icon-button-selected-shape-round | `` | Corner radius for all selected round size variants. |
| --m3e-icon-button-selected-shape-square | `` | Corner radius for all selected square size variants. |
| --m3e-icon-button-shape-pressed-morph | `` | Corner radius for all pressed size variants. |
| --m3e-icon-button-narrow-leading-space | `` | Leading space for all size variants (narrow). |
| --m3e-icon-button-narrow-trailing-space | `` | Trailing space for all size variants (narrow). |
| --m3e-icon-button-default-leading-space | `` | Leading space for all size variants (default). |
| --m3e-icon-button-default-trailing-space | `` | Trailing space for all size variants (default). |
| --m3e-icon-button-wide-leading-space | `` | Leading space for all size variants (wide). |
| --m3e-icon-button-wide-trailing-space | `` | Trailing space for all size variants (wide). |
| --m3e-icon-button-extra-small-container-height | `` | Height of the extra-small container. |
| --m3e-icon-button-extra-small-outline-thickness | `` | Outline thickness for extra-small. |
| --m3e-icon-button-extra-small-icon-size | `` | Icon size for extra-small. |
| --m3e-icon-button-extra-small-shape-round | `` | Corner radius for round extra-small. |
| --m3e-icon-button-extra-small-shape-square | `` | Corner radius for square extra-small. |
| --m3e-icon-button-extra-small-selected-shape-round | `` | Corner radius for selected round extra-small. |
| --m3e-icon-button-extra-small-selected-shape-square | `` | Corner radius for selected square extra-small. |
| --m3e-icon-button-extra-small-shape-pressed-morph | `` | Corner radius for pressed extra-small. |
| --m3e-icon-button-extra-small-narrow-leading-space | `` | Leading space for extra-small (narrow). |
| --m3e-icon-button-extra-small-narrow-trailing-space | `` | Trailing space for extra-small (narrow). |
| --m3e-icon-button-extra-small-default-leading-space | `` | Leading space for extra-small (default). |
| --m3e-icon-button-extra-small-default-trailing-space | `` | Trailing space for extra-small (default). |
| --m3e-icon-button-extra-small-wide-leading-space | `` | Leading space for extra-small (wide). |
| --m3e-icon-button-extra-small-wide-trailing-space | `` | Trailing space for extra-small (wide). |
| --m3e-icon-button-small-container-height | `` | Height of the small container. |
| --m3e-icon-button-small-outline-thickness | `` | Outline thickness for small. |
| --m3e-icon-button-small-icon-size | `` | Icon size for small. |
| --m3e-icon-button-small-shape-round | `` | Corner radius for round small. |
| --m3e-icon-button-small-shape-square | `` | Corner radius for square small. |
| --m3e-icon-button-small-selected-shape-round | `` | Corner radius for selected round small. |
| --m3e-icon-button-small-selected-shape-square | `` | Corner radius for selected square small. |
| --m3e-icon-button-small-shape-pressed-morph | `` | Corner radius for pressed small. |
| --m3e-icon-button-small-narrow-leading-space | `` | Leading space for small (narrow). |
| --m3e-icon-button-small-narrow-trailing-space | `` | Trailing space for small (narrow). |
| --m3e-icon-button-small-default-leading-space | `` | Leading space for small (default). |
| --m3e-icon-button-small-default-trailing-space | `` | Trailing space for small (default). |
| --m3e-icon-button-small-wide-leading-space | `` | Leading space for small (wide). |
| --m3e-icon-button-small-wide-trailing-space | `` | Trailing space for small (wide). |
| --m3e-icon-button-medium-container-height | `` | Height of the medium container. |
| --m3e-icon-button-medium-outline-thickness | `` | Outline thickness for medium. |
| --m3e-icon-button-medium-icon-size | `` | Icon size for medium. |
| --m3e-icon-button-medium-shape-round | `` | Corner radius for round medium. |
| --m3e-icon-button-medium-shape-square | `` | Corner radius for square medium. |
| --m3e-icon-button-medium-selected-shape-round | `` | Corner radius for selected round medium. |
| --m3e-icon-button-medium-selected-shape-square | `` | Corner radius for selected square medium. |
| --m3e-icon-button-medium-shape-pressed-morph | `` | Corner radius for pressed medium. |
| --m3e-icon-button-medium-narrow-leading-space | `` | Leading space for medium (narrow). |
| --m3e-icon-button-medium-narrow-trailing-space | `` | Trailing space for medium (narrow). |
| --m3e-icon-button-medium-default-leading-space | `` | Leading space for medium (default). |
| --m3e-icon-button-medium-default-trailing-space | `` | Trailing space for medium (default). |
| --m3e-icon-button-medium-wide-leading-space | `` | Leading space for medium (wide). |
| --m3e-icon-button-medium-wide-trailing-space | `` | Trailing space for medium (wide). |
| --m3e-icon-button-large-container-height | `` | Height of the large container. |
| --m3e-icon-button-large-outline-thickness | `` | Outline thickness for large. |
| --m3e-icon-button-large-icon-size | `` | Icon size for large. |
| --m3e-icon-button-large-shape-round | `` | Corner radius for round large. |
| --m3e-icon-button-large-shape-square | `` | Corner radius for square large. |
| --m3e-icon-button-large-selected-shape-round | `` | Corner radius for selected round large. |
| --m3e-icon-button-large-selected-shape-square | `` | Corner radius for selected square large. |
| --m3e-icon-button-large-shape-pressed-morph | `` | Corner radius for pressed large. |
| --m3e-icon-button-large-narrow-leading-space | `` | Leading space for large (narrow). |
| --m3e-icon-button-large-narrow-trailing-space | `` | Trailing space for large (narrow). |
| --m3e-icon-button-large-default-leading-space | `` | Leading space for large (default). |
| --m3e-icon-button-large-default-trailing-space | `` | Trailing space for large (default). |
| --m3e-icon-button-large-wide-leading-space | `` | Leading space for large (wide). |
| --m3e-icon-button-large-wide-trailing-space | `` | Trailing space for large (wide). |
| --m3e-icon-button-extra-large-container-height | `` | Height of the extra-large container. |
| --m3e-icon-button-extra-large-outline-thickness | `` | Outline thickness for extra-large. |
| --m3e-icon-button-extra-large-icon-size | `` | Icon size for extra-large. |
| --m3e-icon-button-extra-large-shape-round | `` | Corner radius for round extra-large. |
| --m3e-icon-button-extra-large-shape-square | `` | Corner radius for square extra-large. |
| --m3e-icon-button-extra-large-selected-shape-round | `` | Corner radius for selected round extra-large. |
| --m3e-icon-button-extra-large-selected-shape-square | `` | Corner radius for selected square extra-large. |
| --m3e-icon-button-extra-large-shape-pressed-morph | `` | Corner radius for pressed extra-large. |
| --m3e-icon-button-extra-large-narrow-leading-space | `` | Leading space for extra-large (narrow). |
| --m3e-icon-button-extra-large-narrow-trailing-space | `` | Trailing space for extra-large (narrow). |
| --m3e-icon-button-extra-large-default-leading-space | `` | Leading space for extra-large (default). |
| --m3e-icon-button-extra-large-default-trailing-space | `` | Trailing space for extra-large (default). |
| --m3e-icon-button-extra-large-wide-leading-space | `` | Leading space for extra-large (wide). |
| --m3e-icon-button-extra-large-wide-trailing-space | `` | Trailing space for extra-large (wide). |
| --m3e-icon-button-outline-color | `` | Default outline color for all variants. |
| --m3e-icon-button-disabled-outline-color | `` | Outline color when disabled (all variants). |
| --m3e-icon-button-hover-outline-color | `` | Outline color on hover (all variants). |
| --m3e-icon-button-focus-outline-color | `` | Outline color on focus (all variants). |
| --m3e-icon-button-pressed-outline-color | `` | Outline color on pressed (all variants). |
| --m3e-icon-button-container-color | `` | Default container background color for all variants. |
| --m3e-icon-button-unselected-container-color | `` | Unselected container background color for all variants. |
| --m3e-icon-button-selected-container-color | `` | Selected container background color for all variants. |
| --m3e-icon-button-icon-color | `` | Default icon color for tonal variant. |
| --m3e-icon-button-container-color | `` | Default container background color for tonal variant. |
| --m3e-icon-button-unselected-icon-color | `` | Unselected icon color for tonal variant. |
| --m3e-icon-button-unselected-container-color | `` | Unselected container background color for tonal variant. |
| --m3e-icon-button-selected-icon-color | `` | Selected icon color for tonal variant. |
| --m3e-icon-button-selected-container-color | `` | Selected container background color for tonal variant. |
| --m3e-icon-button-icon-color | `` | Default icon color for all variants. |
| --m3e-icon-button-unselected-icon-color | `` | Unselected icon color for all variants. |
| --m3e-icon-button-selected-icon-color | `` | Selected icon color for all variants. |
| --m3e-icon-button-disabled-container-color | `` | Container background color when disabled (all variants). |
| --m3e-icon-button-disabled-container-opacity | `` | Opacity of container when disabled (all variants). |
| --m3e-icon-button-disabled-icon-color | `` | Icon color when disabled (all variants). |
| --m3e-icon-button-disabled-icon-opacity | `` | Icon opacity when disabled (all variants). |
| --m3e-icon-button-hover-icon-color | `` | Icon color on hover (all variants). |
| --m3e-icon-button-hover-state-layer-color | `` | State layer color on hover (all variants). |
| --m3e-icon-button-hover-state-layer-opacity | `` | State layer opacity on hover (all variants). |
| --m3e-icon-button-hover-unselected-icon-color | `` | Unselected icon color on hover (all variants). |
| --m3e-icon-button-hover-unselected-state-layer-color | `` | Unselected state layer color on hover (all variants). |
| --m3e-icon-button-hover-selected-icon-color | `` | Selected icon color on hover (all variants). |
| --m3e-icon-button-hover-selected-state-layer-color | `` | Selected state layer color on hover (all variants). |
| --m3e-icon-button-focus-icon-color | `` | Icon color on focus (all variants). |
| --m3e-icon-button-focus-state-layer-color | `` | State layer color on focus (all variants). |
| --m3e-icon-button-focus-state-layer-opacity | `` | State layer opacity on focus (all variants). |
| --m3e-icon-button-focus-unselected-icon-color | `` | Unselected icon color on focus (all variants). |
| --m3e-icon-button-focus-unselected-state-layer-color | `` | Unselected state layer color on focus (all variants). |
| --m3e-icon-button-focus-selected-icon-color | `` | Selected icon color on focus (all variants). |
| --m3e-icon-button-focus-selected-state-layer-color | `` | Selected state layer color on focus (all variants). |
| --m3e-icon-button-pressed-icon-color | `` | Icon color on pressed (all variants). |
| --m3e-icon-button-pressed-state-layer-color | `` | State layer color on pressed (all variants). |
| --m3e-icon-button-pressed-state-layer-opacity | `` | State layer opacity on pressed (all variants). |
| --m3e-icon-button-pressed-unselected-icon-color | `` | Unselected icon color on pressed (all variants). |
| --m3e-icon-button-pressed-unselected-state-layer-color | `` | Unselected state layer color on pressed (all variants). |
| --m3e-icon-button-pressed-selected-icon-color | `` | Selected icon color on pressed (all variants). |
| --m3e-icon-button-pressed-selected-state-layer-color | `` | Selected state layer color on pressed (all variants). |
| --m3e-outlined-icon-button-icon-color | `` | Default icon color for outlined variant. |
| --m3e-outlined-icon-button-outline-color | `` | Default outline color for outlined variant. |
| --m3e-outlined-icon-button-unselected-icon-color | `` | Unselected icon color for outlined variant. |
| --m3e-outlined-icon-button-selected-icon-color | `` | Selected icon color for outlined variant. |
| --m3e-outlined-icon-button-selected-container-color | `` | Selected container background color for outlined variant. |
| --m3e-outlined-icon-button-disabled-container-color | `` | Container background color when disabled (outlined). |
| --m3e-outlined-icon-button-disabled-container-opacity | `` | Opacity of container when disabled (outlined). |
| --m3e-outlined-icon-button-disabled-icon-color | `` | Icon color when disabled (outlined). |
| --m3e-outlined-icon-button-disabled-icon-opacity | `` | Icon opacity when disabled (outlined). |
| --m3e-outlined-icon-button-disabled-outline-color | `` | Outline color when disabled (outlined). |
| --m3e-outlined-icon-button-hover-icon-color | `` | Icon color on hover (outlined). |
| --m3e-outlined-icon-button-hover-outline-color | `` | Outline color on hover (outlined). |
| --m3e-outlined-icon-button-hover-state-layer-color | `` | State layer color on hover (outlined). |
| --m3e-outlined-icon-button-hover-state-layer-opacity | `` | State layer opacity on hover (outlined). |
| --m3e-outlined-icon-button-hover-unselected-icon-color | `` | Unselected icon color on hover (outlined). |
| --m3e-outlined-icon-button-hover-unselected-state-layer-color | `` | Unselected state layer color on hover (outlined). |
| --m3e-outlined-icon-button-hover-selected-icon-color | `` | Selected icon color on hover (outlined). |
| --m3e-outlined-icon-button-hover-selected-state-layer-color | `` | Selected state layer color on hover (outlined). |
| --m3e-outlined-icon-button-focus-icon-color | `` | Icon color on focus (outlined). |
| --m3e-outlined-icon-button-focus-outline-color | `` | Outline color on focus (outlined). |
| --m3e-outlined-icon-button-focus-state-layer-color | `` | State layer color on focus (outlined). |
| --m3e-outlined-icon-button-focus-state-layer-opacity | `` | State layer opacity on focus (outlined). |
| --m3e-outlined-icon-button-focus-unselected-icon-color | `` | Unselected icon color on focus (outlined). |
| --m3e-outlined-icon-button-focus-unselected-state-layer-color | `` | Unselected state layer color on focus (outlined). |
| --m3e-outlined-icon-button-focus-selected-icon-color | `` | Selected icon color on focus (outlined). |
| --m3e-outlined-icon-button-focus-selected-state-layer-color | `` | Selected state layer color on focus (outlined). |
| --m3e-outlined-icon-button-pressed-icon-color | `` | Icon color on pressed (outlined). |
| --m3e-outlined-icon-button-pressed-outline-color | `` | Outline color on pressed (outlined). |
| --m3e-outlined-icon-button-pressed-state-layer-color | `` | State layer color on pressed (outlined). |
| --m3e-outlined-icon-button-pressed-state-layer-opacity | `` | State layer opacity on pressed (outlined). |
| --m3e-outlined-icon-button-pressed-unselected-icon-color | `` | Unselected icon color on pressed (outlined). |
| --m3e-outlined-icon-button-pressed-unselected-state-layer-color | `` | Unselected state layer color on pressed (outlined). |
| --m3e-outlined-icon-button-pressed-selected-icon-color | `` | Selected icon color on pressed (outlined). |
| --m3e-outlined-icon-button-pressed-selected-state-layer-color | `` | Selected state layer color on pressed (outlined). |
| --m3e-filled-icon-button-icon-color | `` | Default icon color for filled variant. |
| --m3e-filled-icon-button-container-color | `` | Default container background color for filled variant. |
| --m3e-filled-icon-button-unselected-icon-color | `` | Unselected icon color for filled variant. |
| --m3e-filled-icon-button-unselected-container-color | `` | Unselected container background color for filled variant. |
| --m3e-filled-icon-button-selected-icon-color | `` | Selected icon color for filled variant. |
| --m3e-filled-icon-button-selected-container-color | `` | Selected container background color for filled variant. |
| --m3e-filled-icon-button-disabled-container-color | `` | Container background color when disabled (filled). |
| --m3e-filled-icon-button-disabled-container-opacity | `` | Opacity of container when disabled (filled). |
| --m3e-filled-icon-button-disabled-icon-color | `` | Icon color when disabled (filled). |
| --m3e-filled-icon-button-disabled-icon-opacity | `` | Icon opacity when disabled (filled). |
| --m3e-filled-icon-button-hover-icon-color | `` | Icon color on hover (filled). |
| --m3e-filled-icon-button-hover-state-layer-color | `` | State layer color on hover (filled). |
| --m3e-filled-icon-button-hover-state-layer-opacity | `` | State layer opacity on hover (filled). |
| --m3e-filled-icon-button-hover-unselected-icon-color | `` | Unselected icon color on hover (filled). |
| --m3e-filled-icon-button-hover-unselected-state-layer-color | `` | Unselected state layer color on hover (filled). |
| --m3e-filled-icon-button-hover-selected-icon-color | `` | Selected icon color on hover (filled). |
| --m3e-filled-icon-button-hover-selected-state-layer-color | `` | Selected state layer color on hover (filled). |
| --m3e-filled-icon-button-focus-icon-color | `` | Icon color on focus (filled). |
| --m3e-filled-icon-button-focus-state-layer-color | `` | State layer color on focus (filled). |
| --m3e-filled-icon-button-focus-state-layer-opacity | `` | State layer opacity on focus (filled). |
| --m3e-filled-icon-button-focus-unselected-icon-color | `` | Unselected icon color on focus (filled). |
| --m3e-filled-icon-button-focus-unselected-state-layer-color | `` | Unselected state layer color on focus (filled). |
| --m3e-filled-icon-button-focus-selected-icon-color | `` | Selected icon color on focus (filled). |
| --m3e-filled-icon-button-focus-selected-state-layer-color | `` | Selected state layer color on focus (filled). |
| --m3e-filled-icon-button-pressed-icon-color | `` | Icon color on pressed (filled). |
| --m3e-filled-icon-button-pressed-state-layer-color | `` | State layer color on pressed (filled). |
| --m3e-filled-icon-button-pressed-state-layer-opacity | `` | State layer opacity on pressed (filled). |
| --m3e-filled-icon-button-pressed-unselected-icon-color | `` | Unselected icon color on pressed (filled). |
| --m3e-filled-icon-button-pressed-unselected-state-layer-color | `` | Unselected state layer color on pressed (filled). |
| --m3e-filled-icon-button-pressed-selected-icon-color | `` | Selected icon color on pressed (filled). |
| --m3e-filled-icon-button-pressed-selected-state-layer-color | `` | Selected state layer color on pressed (filled). |
| --m3e-tonal-icon-button-icon-color | `` | Default icon color for tonal variant. |
| --m3e-tonal-icon-button-container-color | `` | Default container background color for tonal variant. |
| --m3e-tonal-icon-button-unselected-icon-color | `` | Unselected icon color for tonal variant. |
| --m3e-tonal-icon-button-unselected-container-color | `` | Unselected container background color for tonal variant. |
| --m3e-tonal-icon-button-selected-icon-color | `` | Selected icon color for tonal variant. |
| --m3e-tonal-icon-button-selected-container-color | `` | Selected container background color for tonal variant. |
| --m3e-tonal-icon-button-disabled-container-color | `` | Container background color when disabled (tonal). |
| --m3e-tonal-icon-button-disabled-container-opacity | `` | Opacity of container when disabled (tonal). |
| --m3e-tonal-icon-button-disabled-icon-color | `` | Icon color when disabled (tonal). |
| --m3e-tonal-icon-button-disabled-icon-opacity | `` | Icon opacity when disabled (tonal). |
| --m3e-tonal-icon-button-hover-icon-color | `` | Icon color on hover (tonal). |
| --m3e-tonal-icon-button-hover-state-layer-color | `` | State layer color on hover (tonal). |
| --m3e-tonal-icon-button-hover-state-layer-opacity | `` | State layer opacity on hover (tonal). |
| --m3e-tonal-icon-button-hover-unselected-icon-color | `` | Unselected icon color on hover (tonal). |
| --m3e-tonal-icon-button-hover-unselected-state-layer-color | `` | Unselected state layer color on hover (tonal). |
| --m3e-tonal-icon-button-hover-selected-icon-color | `` | Selected icon color on hover (tonal). |
| --m3e-tonal-icon-button-hover-selected-state-layer-color | `` | Selected state layer color on hover (tonal). |
| --m3e-tonal-icon-button-focus-icon-color | `` | Icon color on focus (tonal). |
| --m3e-tonal-icon-button-focus-state-layer-color | `` | State layer color on focus (tonal). |
| --m3e-tonal-icon-button-focus-state-layer-opacity | `` | State layer opacity on focus (tonal). |
| --m3e-tonal-icon-button-focus-unselected-icon-color | `` | Unselected icon color on focus (tonal). |
| --m3e-tonal-icon-button-focus-unselected-state-layer-color | `` | Unselected state layer color on focus (tonal). |
| --m3e-tonal-icon-button-focus-selected-icon-color | `` | Selected icon color on focus (tonal). |
| --m3e-tonal-icon-button-focus-selected-state-layer-color | `` | Selected state layer color on focus (tonal). |
| --m3e-tonal-icon-button-pressed-icon-color | `` | Icon color on pressed (tonal). |
| --m3e-tonal-icon-button-pressed-state-layer-color | `` | State layer color on pressed (tonal). |
| --m3e-tonal-icon-button-pressed-state-layer-opacity | `` | State layer opacity on pressed (tonal). |
| --m3e-tonal-icon-button-pressed-unselected-icon-color | `` | Unselected icon color on pressed (tonal). |
| --m3e-tonal-icon-button-pressed-unselected-state-layer-color | `` | Unselected state layer color on pressed (tonal). |
| --m3e-tonal-icon-button-pressed-selected-icon-color | `` | Selected icon color on pressed (tonal). |
| --m3e-tonal-icon-button-pressed-selected-state-layer-color | `` | Selected state layer color on pressed (tonal). |
| --m3e-standard-icon-button-icon-color | `` | Default icon color for standard variant. |
| --m3e-standard-icon-button-unselected-icon-color | `` | Unselected icon color for standard variant. |
| --m3e-standard-icon-button-selected-icon-color | `` | Selected icon color for standard variant. |
| --m3e-standard-icon-button-disabled-container-color | `` | Container background color when disabled (standard). |
| --m3e-standard-icon-button-disabled-container-opacity | `` | Opacity of container when disabled (standard). |
| --m3e-standard-icon-button-disabled-icon-color | `` | Icon color when disabled (standard). |
| --m3e-standard-icon-button-disabled-icon-opacity | `` | Icon opacity when disabled (standard). |
| --m3e-standard-icon-button-hover-icon-color | `` | Icon color on hover (standard). |
| --m3e-standard-icon-button-hover-state-layer-color | `` | State layer color on hover (standard). |
| --m3e-standard-icon-button-hover-state-layer-opacity | `` | State layer opacity on hover (standard). |
| --m3e-standard-icon-button-hover-unselected-icon-color | `` | Unselected icon color on hover (standard). |
| --m3e-standard-icon-button-hover-unselected-state-layer-color | `` | Unselected state layer color on hover (standard). |
| --m3e-standard-icon-button-hover-selected-icon-color | `` | Selected icon color on hover (standard). |
| --m3e-standard-icon-button-hover-selected-state-layer-color | `` | Selected state layer color on hover (standard). |
| --m3e-standard-icon-button-focus-icon-color | `` | Icon color on focus (standard). |
| --m3e-standard-icon-button-focus-state-layer-color | `` | State layer color on focus (standard). |
| --m3e-standard-icon-button-focus-state-layer-opacity | `` | State layer opacity on focus (standard). |
| --m3e-standard-icon-button-focus-unselected-icon-color | `` | Unselected icon color on focus (standard). |
| --m3e-standard-icon-button-focus-unselected-state-layer-color | `` | Unselected state layer color on focus (standard). |
| --m3e-standard-icon-button-focus-selected-icon-color | `` | Selected icon color on focus (standard). |
| --m3e-standard-icon-button-focus-selected-state-layer-color | `` | Selected state layer color on focus (standard). |
| --m3e-standard-icon-button-pressed-icon-color | `` | Icon color on pressed (standard). |
| --m3e-standard-icon-button-pressed-state-layer-color | `` | State layer color on pressed (standard). |
| --m3e-standard-icon-button-pressed-state-layer-opacity | `` | State layer opacity on pressed (standard). |
| --m3e-standard-icon-button-pressed-unselected-icon-color | `` | Unselected icon color on pressed (standard). |
| --m3e-standard-icon-button-pressed-unselected-state-layer-color | `` | Unselected state layer color on pressed (standard). |
| --m3e-standard-icon-button-pressed-selected-icon-color | `` | Selected icon color on pressed (standard). |
| --m3e-standard-icon-button-pressed-selected-state-layer-color | `` | Selected state layer color on pressed (standard). |



---

## Icon


The m3e-icon component makes it easy to use Material Symbols in your application. It supports
        outlined, rounded, and sharp variants, as well as variable font features like fill, weight, grade, and optical
        size. For more information, see the
        
          Material Symbol Guide
        
        and
         Material Symbol Library .

The Material Symbols font is the easiest way to incorporate Material Symbols into your application. Using the
        
          Fonts CSS API, you can use variable fonts to optimize icon usage within your application. See
        
          Can I Use's Variable Fonts
        
        to determine whether your user's browser supports variable fonts.

Alternatively, the @m3e/icons package provides SVG versions of Material Symbols that register
        automatically with m3e-icon. See the SVG Icons section below for usage details.

```javascript
import "@m3e/web/icon";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Basic icons

The following illustrates the basic use of the m3e-icon component. Use the
        name attribute to specify the name of the
        Material Symbol to
        present.

```html
<m3e-icon name="home"></m3e-icon>
```

#### Variable fonts

The following illustrates a link used to download a variable font for outlined icons with fill support.

```html
<link
  href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0"
  rel="stylesheet"
/>
```

#### Appearance variants

The m3e-icon component supports appearance variants and fine-grained typographic controls for fill,
        weight, grade, and optical size.

Use the variant attribute to control the visual style of the icon. Supported values include:
        outlined (default), rounded, and sharp. Use the
        filled attribute to specify whether the icon is filled (1) or unfilled
        (0). This attribute maps to the FILL axis of the variable font.

The weight attribute adjusts the thickness and boldness of the icon's strokes. It behaves like font
        weight in text accepting values from 100 to 700. Use the grade attribute
        to adjust the stroke thickness of an icon. Supported values include: low,
        medium (default) and high. This attribute maps to the GRAD axis of the
        variable font with values like -25, 0, or 200.

The optical-size attribute supports values from 20 to 48 indicating the
        optical size of the icon.

#### SVG icons

As an alternative to use of variable fonts, you can use the @m3e/icons package for applications
        that prefer SVG-based icons. This package supplies SVG data sourced from
        @material-symbols/svg-400 and integrates with the existing m3e-icon component through
        an internal icon registry.

```javascript
import "@m3e/icons/outlined/search";
import "@m3e/icons/outlined/home";
import "@m3e/icons/outlined/settings";
import "@m3e/icons/outlined/favorite";
import "@m3e/icons/outlined/notifications";
```

Icons are organized by Material Symbols variant families (outlined, rounded,
        sharp). You can register a specific icon by importing its module:

```javascript
import "@m3e/icons/outlined/search";
```

Or register an entire variant family at once:

```javascript
import "@m3e/icons/outlined";
```

Each icon module performs a side-effect registration with the internal registry used by
        m3e-icon. Once registered, the icon becomes available for rendering. If an icon is not registered,
        it will fall back to the Material Symbols variable font.

### Accessibility

Icons are given the ARIA role="img", indicating that they represent meaningful visual content and
        should be interpreted by assistive technologies as images.

Include aria-hidden="true" if the icon is purely decorative. Otherwise, they must be labeled using
        aria-label or aria-labelledby.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/icon.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| _icon |  | `HTMLSpanElement | undefined` | `` |  |
| #iconRegistryUnobserve |  | `() => void | undefined` | `` |  |
| name | name | `string` | `""` | The name of the icon. |
| variant | variant | `IconVariant` | `"outlined"` | The appearance variant of the icon. |
| filled | filled | `boolean` | `false` | Whether the icon is filled. |
| grade | grade | `IconGrade` | `"medium"` | The grade of the icon. |
| weight | weight | `IconWeight` | `400` | A value from 100 to 700 indicating the weight of the icon. |
| opticalSize | optical-size | `number` | `24` | A value from 20 to 48 indicating the optical size of the icon. |



---

## List


The @m3e/web/list module provides expressive, accessible components for organizing and displaying
        lists of items.

```javascript
import "@m3e/web/list";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Lists

To create a list of items, use the m3e-list component with one or more
        m3e-list-item components nested inside it.

##### Anatomy

The m3e-list-item component provides a modular layout for structured content blocks. It exposes the
        following named slots:

```html
<m3e-list>
  <m3e-list-item>
    <m3e-icon slot="leading" name="person"></m3e-icon>
    <span slot="overline">Overline</span>
    Headline
    <span slot="supporting-text">Supporting text</span>
    <span slot="trailing">100+</span>
  </m3e-list-item>
</m3e-list>
```

##### Variants

There are two appearance variants standard (default) and segmented. Use the
        variant attribute to control a list's appearance.

```html
<m3e-list>
  <m3e-list-item>Item 1</m3e-list-item>
  <!-- Additional items omitted for brevity -->
</m3e-list>
```

The following presents the segmented variant inside a filled card in order to illustrate color and shape.

```html
<m3e-list variant="segmented">
  <m3e-list-item>Item 1</m3e-list-item>
  <!-- Additional items omitted for brevity -->
</m3e-list>
```

##### Multiline items

List items are responsive containers that automatically adapt their height and internal spacing according to the
        item's line count, ensuring correct layout for one-line, two-line, and three-line configurations.

```html
<m3e-list>
  <m3e-list-item>Label text</m3e-list-item>
  <m3e-list-item>
    Label text
    <span slot="supporting-text">Supporting text</span>
  </m3e-list-item>
  <m3e-list-item>
    <span slot="overline">Overline</span>
    Label text
    <span slot="supporting-text">Supporting text</span>
  </m3e-list-item>
</m3e-list>
```

##### Media content

List items automatically size and position leading and trailing media—such as videos, images, avatars, and
        icons—according to the item's detected line count, reserving space when needed to keep visuals consistently
        aligned across one-, two-, and three-line configurations.

```html
<m3e-list>
  <m3e-list-item>
    <m3e-icon slot="leading" name="stars"></m3e-icon>
    Label text
    <m3e-icon slot="trailing" name="arrow_right"></m3e-icon>
  </m3e-list-item>
  <!-- Additional items omitted for brevity -->
</m3e-list>
```

```html
<m3e-list>
  <m3e-list-item>
    <m3e-avatar slot="leading">AB</m3e-avatar>
    Label text
    <m3e-icon slot="trailing" name="arrow_right"></m3e-icon>
  </m3e-list-item>
  <!-- Additional items omitted for brevity -->
</m3e-list>
```

```html
<m3e-list>
  <m3e-list-item>
    <img slot="leading" src="[YOUR IMAGE URL HERE]" />
    Label text
    <m3e-icon slot="trailing" name="arrow_right"></m3e-icon>
  </m3e-list-item>
  <!-- Additional items omitted for brevity -->
</m3e-list>
```

```html
<m3e-list>
  <m3e-list-item>
    <video slot="leading" autoplay loop poster="[YOUR IMAGE URL HERE]" preload="auto">
      <source src="[YOUR VIDEO URL HERE]" type="video/mp4"/>
    </video>
    Label text
    <m3e-icon slot="trailing" name="arrow_right"></m3e-icon>
  </m3e-list-item>
  <!-- Additional items omitted for brevity -->
</m3e-list>
```

##### Dividers

The following example illustrates use of the m3e-divider to provide separators between items in a
        m3e-list. For more information on dividers, see Divider.

Dividers are only supported for the standard variant and are automatically hidden for segmented lists.

```html
<m3e-list>
  <m3e-list-item>Item 1</m3e-list-item>
  <m3e-divider></m3e-divider>
  <m3e-list-item>Item 2</m3e-list-item>
  <m3e-divider></m3e-divider>
  <m3e-list-item>Item 3</m3e-list-item>
</m3e-list>
```

Dividers can also be inset using the inset attribute of a m3e-divider.

```html
<m3e-list>
  <m3e-list-item>Item 1</m3e-list-item>
  <m3e-divider inset></m3e-divider>
  <!-- Additional items omitted for brevity -->
</m3e-list>
```

#### Action lists

Use the m3e-action-list and m3e-list-action to create a list where each item performs
        a single action. Action lists support the same appearance variants as m3e-list and
        m3e-list-action supports the same slots as m3e-list-item.

```html
<m3e-action-list>
  <m3e-list-action>Action 1</m3e-list-action>
  <!-- Additional actions omitted for brevity -->
</m3e-action-list>
```

The following presents the segmented variant inside a filled card in order to illustrate color and shape.

```html
<m3e-action-list variant="segmented">
  <m3e-list-action>Action 1</m3e-list-action>
  <!-- Additional actions omitted for brevity -->
</m3e-action-list>
```

##### Disabling

Individual list actions can be disabled using the disabled attribute.

```html
<m3e-action-list>
  <m3e-list-action disabled>Disabled action 1</m3e-list-action>
  <!-- Additional actions omitted for brevity -->
</m3e-action-list>
```

The following presents the segmented variant inside a filled card in order to illustrate color and shape.

```html
<m3e-action-list variant="segmented">
  <m3e-list-action disabled>Disabled action 1</m3e-list-action>
  <!-- Additional actions omitted for brevity -->
</m3e-action-list>
```

##### Links

List actions can also behave like links by specifying a URL using the href attribute. You can also
        specify target, rel and download similar to native anchor tags.

```html
<m3e-action-list>
  <m3e-list-action href="https://www.google.com" target="_blank">Google</m3e-list-action>
</m3e-action-list>
```

#### Nested lists

Both m3e-list and m3e-action-list can use an m3e-expandable-list-item to
        present hierarchical content that can be expanded or collapsed. The
        m3e-expandable-list-item provides a disclosure-style header that toggles the visibility of a nested
        list, allowing related actions or items to be grouped without overwhelming the parent list.

```html
<m3e-action-list>
  <m3e-expandable-list-item>
    <m3e-icon slot="leading" name="stars"></m3e-icon>
    List item
    <div slot="items">
      <m3e-list-action>
        <m3e-icon slot="leading" name="stars"></m3e-icon>
        List item
      </m3e-list-action>
      <!-- Additional actions omitted for brevity -->
    </div>
  </m3e-expandable-list-item>
  <!-- Additional items omitted for brevity -->
</m3e-action-list>
```

The following presents the segmented variant inside a filled card in order to illustrate color and shape.

```html
<m3e-action-list variant="segmented">
  <m3e-expandable-list-item>
    <m3e-icon slot="leading" name="stars"></m3e-icon>
    List item
    <div slot="items">
      <m3e-list-action>
        <m3e-icon slot="leading" name="stars"></m3e-icon>
        List item
      </m3e-list-action>
      <!-- Additional actions omitted for brevity -->
    </div>
  </m3e-expandable-list-item>
  <!-- Additional items omitted for brevity -->
</m3e-action-list>
```

#### Selection lists

Use the m3e-selection-list and m3e-list-option to create a list for selecting values,
        where each item performs a single option. Selection lists support the same appearance variants as
        m3e-list and m3e-list-option supports the same slots as m3e-list-item.
        However, the selection indicator will replaces content in the trailing slot unless selection
        indicators are hidden.

Use the selected attribute to control the selected state of a m3e-list-option. When
        clicked, a cancellable input event is emitted followed by a change event. To cancel
        selection change, call preventDefault during input.

```html
<m3e-selection-list>
  <m3e-list-option>Option 1</m3e-list-option>
  <!-- Additional options omitted for brevity -->
</m3e-selection-list>
```

The following presents the segmented variant inside a filled card in order to illustrate color and shape.

```html
<m3e-selection-list variant="segmented">
  <m3e-list-option>Option 1</m3e-list-option>
  <!-- Additional options omitted for brevity -->
</m3e-selection-list>
```

##### Multiple selection

Selection lists support both single-select and multi-select modes. Use the
        multi attribute to allow multiple options to be selected simultaneously.

```html
<m3e-selection-list multi>
  <m3e-list-option>Option 1</m3e-list-option>
  <!-- Additional options omitted for brevity -->
</m3e-selection-list>
```

The following presents the segmented variant inside a filled card in order to illustrate color and shape.

```html
<m3e-selection-list variant="segmented" multi>
  <m3e-list-option>Option 1</m3e-list-option>
  <!-- Additional options omitted for brevity -->
</m3e-selection-list>
```

##### Hiding the selection indicator

Use the hide-selection-indicator attribute of m3e-selection-list to hide selection
        indicators. If an option has an icon via use of the trailing slot, the icon is presented.

```html
<m3e-selection-list multi hide-selection-indicator>
  <m3e-list-option selected>Option 1<m3e-icon slot="trailing" name="bookmark"></m3e-icon></m3e-list-option>
  <m3e-list-option>Option 2<m3e-icon slot="trailing" name="bookmark"></m3e-icon></m3e-list-option>
  <m3e-list-option>Option 3<m3e-icon slot="trailing" name="bookmark"></m3e-icon></m3e-list-option>
</m3e-selection-list>
```

##### Disabling

Individual list options can be disabled using the disabled attribute and can be selected and
        disabled.

```html
<m3e-selection-list multi>
  <m3e-list-option disabled>Option 1</m3e-list-option>
  <m3e-list-option selected disabled>Option 1</m3e-list-option>
  <!-- Additional options omitted for brevity -->
</m3e-selection-list>
```

The following presents the segmented variant inside a filled card in order to illustrate color and shape.

```html
<m3e-selection-list variant="segmented" multi>
  <m3e-list-option disabled>Option 1</m3e-list-option>
  <m3e-list-option selected disabled>Option 1</m3e-list-option>
  <!-- Additional options omitted for brevity -->
</m3e-selection-list>
```

##### Form Associated

Selection lists can participate in form submission as a
        form-associated custom element
        (FACE), contributing its state to the form data. The name attribute defines the key under which the
        component's value is submitted in a form. The list's value is determined by selected options. You can use the
        value of a m3e-list-option to control a option's value. When multiple options are
        selected, form data will include multiple entries keyed by the same name.

The component honors the disabled state (on the option itself) as a
        property-only control. When disabled at runtime, it does not sprout a
        disabled attribute into the DOM.

### Accessibility

Lists are given the ARIA role="list" and list items are given role="listitem" to
        ensure that assistive technologies can correctly interpret the structure and semantics of the content.

Action lists are given the ARIA role="list" and list actions are given
        role="listitem" to ensure that assistive technologies can correctly interpret the structure and
        semantics of the content. Each list action includes a nested interactive element with ARIA
        role="button". When href is specified, the ARIA role link is used instead
        of button to convey the list action provides an interactive reference to a resource. In addition,
        the component presents an internal anchor, hidden from assistive technologies, used to invoke native browser
        features such a context menu options and tooltips. When disabled using the disabled attribute,
        aria-disabled="true" is applied to the nested interactive element in order to convey to assistive
        technologies that the action is disabled.

Selection lists are given the ARIA role="listbox" and options are given
        role="option" to ensure that assistive technologies recognize the widget as a selectable list and
        expose the correct interaction model to users. The aria-selected attribute reflects whether an
        option is currently selected. When an option is selected, aria-selected="true" is exposed to
        assistive technologies; otherwise, it is "false". When disabled using the
        disabled attribute, aria-disabled="true" is applied to the option in order to convey
        to assistive technologies that the option is disabled. When multi-select is enabled through the
        multi attribute, aria-multiselectable="true" is applied to the selection list
        indicating multiple options can be selected.

Expandable list items use ARIA role="listitem"> and emulate the behavior of the native
        details and summary elements. Inside each item, the header is assigned
        role="button"> along with an aria-controls attribute referencing the item's internal
        content wrapper. The content wrapper is given role="list"> to represent the nested list of child
        items. The header's aria-expanded attribute reflects the current expanded or collapsed state of the
        item.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/list.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #items |  | `` | `new Array<M3eListItemElement>()` |  |
| #leadingContentTypes |  | `object` | `{ video: 0, image: 0, avatar: 0, icon: 0, text: 0 }` |  |
| #trailingContentTypes |  | `object` | `{ video: 0, image: 0, avatar: 0, icon: 0, text: 0 }` |  |
| variant | variant | `ListVariant` | `"standard"` | The appearance variant of the list. |
| items |  | `ReadonlyArray<M3eListItemElement>` | `` | The items of the list. |
| leadingContentType |  | `ListItemContentType` | `` | The type of leading content. |
| trailingContentType |  | `ListItemContentType` | `` | The type of trailing content. |
| formAssociated |  | `` | `formAssociated` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the items of the list. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-list-divider-inset-start-size | `` | Start inset for dividers within the list. |
| --m3e-list-divider-inset-end-size | `` | End inset for dividers within the list. |
| --m3e-segmented-list-segment-gap | `` | Gap between list items in segmented variant. |
| --m3e-segmented-list-container-shape | `` | Border radius of the segmented list container. |
| --m3e-segmented-list-item-container-color | `` | Background color of items in segmented variant. |
| --m3e-segmented-list-item-disabled-container-color | `` | Background color of disabled items in segmented variant. |
| --m3e-segmented-list-item-container-shape | `` | Border radius of items in segmented variant. |
| --m3e-segmented-list-item-hover-container-shape | `` | Border radius of items in segmented variant on hover. |
| --m3e-segmented-list-item-focus-container-shape | `` | Border radius of items in segmented variant on focus. |
| --m3e-segmented-list-item-selected-container-shape | `` | Border radius of items in segmented variant when selected. |



---

## Loading Indicator


The m3e-loading-indicator component shows indeterminate progress for a short wait time. It uses
        animation to grab attention, mitigate perceived latency, and indicate that an activity is in progress.

```javascript
import "@m3e/web/loading-indicator";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Variants

There are two loading indicator appearance variants: uncontained (default) and
        contained. Use the variant attribute to change the appearance.

```html
<m3e-loading-indicator></m3e-loading-indicator>
<m3e-loading-indicator variant="contained"></m3e-loading-indicator>
```

### Accessibility

The m3e-loading-indicator implements the ARIA role="progressbar" pattern. By default,
        the component sets aria-valuemin to 0 and aria-valuemax to 100.

Always provide an accessible label via aria-label or aria-labelledby for each loading
        indicator.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/loading-indicator.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| _activeIndicator |  | `HTMLElement | undefined` | `` |  |
| variant | variant | `LoadingIndicatorVariant` | `"uncontained"` | The appearance variant of the indicator. |
| [_wasConnected] |  | `boolean` | `false` |  |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-loading-indicator-active-indicator-color | `` | Uncontained active indicator color. |
| --m3e-loading-indicator-contained-active-indicator-color | `` | Contained active indicator color. |
| --m3e-loading-indicator-contained-container-color | `` | Contained container (background) color. |
| --m3e-loading-indicator-active-indicator-size | `` | Size of the active indicator. |
| --m3e-loading-indicator-container-shape | `` | Container shape. |
| --m3e-loading-indicator-container-size | `` | Container size. |



---

## Menu


The m3e-menu component presents a list of choices on a temporary surface, typically anchored to a
        trigger element.

```javascript
import "@m3e/web/menu";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Basic usage

The m3e-menu is used in conjunction with a m3e-menu-trigger to create a menu opened
        when the parenting element of the trigger is activated. Use the for attribute of the
        m3e-menu-trigger to designate the menu to open.

```html
<m3e-button>
  <m3e-menu-trigger for="menu1">Menu</m3e-menu-trigger>
</m3e-button>
<m3e-menu id="menu1">
  <m3e-menu-item>Item 1</m3e-menu-item>
  <m3e-menu-item>Item 2</m3e-menu-item>
</m3e-menu>
```

#### Variants

There are two appearance variants: standard (default) and vibrant. Use the
        variant attribute to change the appearance.

```html
<m3e-button>
  <m3e-menu-trigger for="menu1">Menu</m3e-menu-trigger>
</m3e-button>
<m3e-menu id="menu1" variant="vibrant">
  <m3e-menu-item>Item 1</m3e-menu-item>
  <m3e-menu-item>Item 2</m3e-menu-item>
</m3e-menu>
```

#### Menu items

The <m3e-menu> component supports three distinct types of menu items, each tailored for
        different interaction patterns and semantic roles:

##### Icons

All menu item types provide two named slots for icons. Use the icon slot to present an icon before
        an item's label and use the trailing-icon slot to present an icon after it.

```html
<m3e-button>
  <m3e-menu-trigger for="menu8">Menu items with icons</m3e-menu-trigger>
</m3e-button>
<m3e-menu id="menu8">
  <m3e-menu-item>
    <m3e-icon slot="icon" name="dialpad"></m3e-icon>
    Redial
  </m3e-menu-item>
  <m3e-menu-item>
    <m3e-icon slot="icon" name="voicemail"></m3e-icon>
    Check voice mail
  </m3e-menu-item>
  <m3e-menu-item>
    <m3e-icon slot="icon" name="notifications_off"></m3e-icon>
    Disable alerts
  </m3e-menu-item>
</m3e-menu>
```

##### Disabling

Use the disabled attribute to disable a menu item.

```html
<!-- Trigger omitted for brevity -->
<m3e-menu id="menu8">
  <m3e-menu-item disabled>
    <m3e-icon slot="icon" name="dialpad"></m3e-icon>
    Redial
  </m3e-menu-item>
  <!-- Additional items omitted for brevity -->
</m3e-menu>
```

##### Checkboxes

Use a m3e-menu-item-checkbox to present a toggleable menu item that supports multi-select. The
        checked attribute reflects the checked state of the menu item. If a menu item specifies an icon
        using the icon slot, it will be replaced with a check icon when checked.

```html
<m3e-button>
  <m3e-menu-trigger for="menu2">Menu with checkboxes</m3e-menu-trigger>
</m3e-button>
<m3e-menu id="menu2">
  <m3e-menu-item-checkbox checked>
    <m3e-icon slot="icon" name="format_bold"></m3e-icon>
    Bold
  </m3e-menu-item-checkbox>
  <m3e-menu-item-checkbox>
    <m3e-icon slot="icon" name="format_italic"></m3e-icon>
    Italic
  </m3e-menu-item-checkbox>
  <m3e-menu-item-checkbox>
    <m3e-icon slot="icon" name="format_underlined"></m3e-icon>
    Underline
  </m3e-menu-item-checkbox>
</m3e-menu>
```

##### Radios

Use a m3e-menu-item-radio to present a toggleable menu item that supports single-select. The
        checked attribute reflects the checked state of the menu item. If a menu item specifies an icon
        using the icon slot, it will be replaced with a check icon when checked.

```html
<m3e-button>
  <m3e-menu-trigger for="menu3">Menu with radios</m3e-menu-trigger>
</m3e-button>
<m3e-menu id="menu3">
  <m3e-menu-item-radio checked>Ascending</m3e-menu-item-radio>
  <m3e-menu-item-radio>Descending</m3e-menu-item-radio>
</m3e-menu>
```

Use a m3e-menu-item-group to organize multiple sets of radio items within a single
        m3e-menu. Each group maintains its own selection state, allowing distinct radio groups to coexist
        independently.

```html
<m3e-button>
  <m3e-menu-trigger for="menu4">Menu with radio groups</m3e-menu-trigger>
</m3e-button>
<m3e-menu id="menu4">
  <m3e-menu-item-group>
    <m3e-menu-item-radio checked>Ascending</m3e-menu-item-radio>
    <m3e-menu-item-radio>Descending</m3e-menu-item-radio>
  </m3e-menu-item-group>
  <m3e-divider></m3e-divider>
  <m3e-menu-item-group>
    <m3e-menu-item-radio checked>Alphabetical</m3e-menu-item-radio>
    <m3e-menu-item-radio>By Date</m3e-menu-item-radio>
  </m3e-menu-item-group>
</m3e-menu>
```

#### Submenus

Submenus are triggered by nesting a m3e-menu-trigger in a m3e-menu-item and
        designating the submenu to open using the for attribute.

```html
<m3e-button>
  <m3e-menu-trigger for="menu5">Menu with submenus</m3e-menu-trigger>
</m3e-button>
<m3e-menu id="menu5">
  <m3e-menu-item>
    <m3e-menu-trigger for="menu6">Fruits with A</m3e-menu-trigger>
  </m3e-menu-item>
  <m3e-menu-item>Grapes</m3e-menu-item>
  <m3e-menu-item>Olive</m3e-menu-item>
  <m3e-menu-item>Orange</m3e-menu-item>
</m3e-menu>
<m3e-menu id="menu6">
  <m3e-menu-item>Apricot</m3e-menu-item>
  <m3e-menu-item>Avocado</m3e-menu-item>
  <m3e-menu-item>
    <m3e-menu-trigger for="menu7">Apples</m3e-menu-trigger>
  </m3e-menu-item>
</m3e-menu>
<m3e-menu id="menu7">
  <m3e-menu-item>Fuji</m3e-menu-item>
  <m3e-menu-item>Granny Smith</m3e-menu-item>
  <m3e-menu-item>Red Delicious</m3e-menu-item>
</m3e-menu>
```

### Accessibility

Menus are given the ARIA role="menu", indicating that the serve as a container for a list of
        interactive menu items.

Triggers augment their parenting elements with aria-haspopup, aria-controls, and
        aria-expanded to create a relationship with the trigger's menu.

When a menu is opened, the focus is set to the first enabled menu item. On close, focus is returned to the
        trigger.

Standard menu items are given ARIA role="menuitem", checkboxes are given
        role="menuitemcheckbox", and radios are given role="menuitemradio". The
        aria-checked attribute reflects the checked state of an item.

Disabled menu items are given aria-disabled="true" in order to convey to assistive technologies
        that the item is disabled. In addition, tabindex is removed to indicate the item is no longer
        focusable.

Menu item groups are given ARIA role="group" and should be labelled using
        aria-label or aria-labelledby.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/menu.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/anchoring": "/node_modules/@m3e/web/dist/core-anchoring.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| __activeMenu |  | `M3eMenuElement | undefined` | `` |  |
| #trigger |  | `HTMLElement | undefined` | `` |  |
| #anchorCleanup |  | `() => void | undefined` | `` |  |
| #listManager |  | `` | `` |  |
| #keyDownHandler |  | `` | `` |  |
| #mouseEnterHandler |  | `` | `` |  |
| #documentClickHandler |  | `` | `` |  |
| #scrollController |  | `` | `new ScrollController(this, { target: null, callback: (target) => target instanceof M3eMenuElement ? target.items.filter((x) => x instanceof M3eMenuItemElement).forEach((x) => x.submenu?.hide()) : this.hideAll(), })` |  |
| #toggleHandler |  | `` | `` |  |
| positionX | position-x | `MenuPositionX` | `"after"` | The position of the menu, on the x-axis. |
| positionY | position-y | `MenuPositionY` | `"below"` | The position of the menu, on the y-axis. |
| variant | variant | `MenuVariant` | `"standard"` | The appearance variant of the menu. |
| items |  | `ReadonlyArray<MenuItemElementBase>` | `` | The items of the menu. |
| isOpen |  | `` | `` | A value indicating whether the menu is open. |
| submenu | submenu | `boolean` | `false` | A value indicating whether the menu is a submenu. |
| formAssociated |  | `` | `formAssociated` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the contents of the menu. |

#### Events

| Name | Description |
| --- | --- |
| beforetoggle | Dispatched before the toggle state changes. |
| toggle | Dispatched after the toggle state has changed. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-menu-container-shape | `` | Controls the corner radius of the menu container. |
| --m3e-menu-active-container-shape | `` | Controls the corner radius of the menu container when active. |
| --m3e-menu-container-min-width | `` | Minimum width of the menu container. |
| --m3e-menu-container-max-width | `` | Maximum width of the menu container. |
| --m3e-menu-container-max-height | `` | Maximum height of the menu container. |
| --m3e-menu-container-padding-block | `` | Vertical padding inside the menu container. |
| --m3e-menu-container-padding-inline | `` | Horizontal padding inside the menu container. |
| --m3e-menu-container-color | `` | Background color of the menu container. |
| --m3e-menu-container-elevation | `` | Box shadow elevation of the menu container. |
| --m3e-vibrant-menu-container-color | `` | Background color of the menu container for vibrant variant. |
| --m3e-menu-divider-spacing | `` | Vertical spacing around slotted `m3e-divider` elements. |
| --m3e-menu-gap | `` | Gap between content in the menu. |



---

## Nav Bar


The m3e-nav-bar is a horizontal bar, typically used on smaller devices, that allows a user to
        switch between 3-5 views.

```javascript
import "@m3e/web/nav-bar";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Modes

The m3e-nav-bar supports three modes: compact (default), expanded, and
        auto. In a compact mode, items are oriented vertically and fill the available space of the bar.
        When extended, items are oriented horizontally and are centered within the bar. Using auto, the
        orientation is responsive and determined by viewport size. Use the mode attribute to change a bar's
        mode.

The following example illustrates both compact and extended modes.

```html
<m3e-nav-bar mode="compact">
  <m3e-nav-item><m3e-icon slot="icon" name="news"></m3e-icon>News</m3e-nav-item>
  <m3e-nav-item><m3e-icon slot="icon" name="globe"></m3e-icon>Global</m3e-nav-item>
  <m3e-nav-item><m3e-icon slot="icon" name="star"></m3e-icon>For you</m3e-nav-item>
  <m3e-nav-item><m3e-icon slot="icon" name="newsstand"></m3e-icon>Trending</m3e-nav-item>
</m3e-nav-bar>
<br />
<m3e-nav-bar mode="extended">
  <!-- Items omitted for brevity -->
</m3e-nav-bar>
```

#### Items

As illustrated above, items are specified using the m3e-nav-item component. Use the default slot to
        specify an item's label and use the icon slot to specify an icon.

```html
<m3e-nav-item><m3e-icon slot="icon" name="news"></m3e-icon>News</m3e-nav-item>
```

#### Selection

The m3e-nav-bar only supports single-select. Use the selected attribute of
        m3e-nav-item to specify which item in a bar is selected. When clicked, a cancellable
        input event is emitted followed by a change event. To cancel selection change, call
        preventDefault during input.

In addition, you can use the selected-icon slots to specify an alternate icon when selected. When
        using the m3e-icon to present icons, the icon will automatically be filled when an item is
        selected.

```html
<m3e-nav-bar>
  <m3e-nav-item selected><m3e-icon slot="icon" name="news"></m3e-icon>News</m3e-nav-item>
  <!-- Additional items omitted for brevity -->
</m3e-nav-bar>
```

#### Disabling

Use the disabled attribute to disable an item. By default, disabled items are not focusable with
        the keyboard. You can use the disabled-interactive attribute to support
        focusability of disabled controls
        to increase their discoverability.

```html
<m3e-nav-bar>
  <m3e-nav-item disabled><m3e-icon slot="icon" name="news"></m3e-icon>News</m3e-nav-item>
  <m3e-nav-item disabled-interactive><m3e-icon slot="icon" name="globe"></m3e-icon>Global</m3e-nav-item>
  <!-- Additional items omitted for brevity -->
</m3e-nav-bar>
```

#### Links

Items can also behave like links by specifying a URL using the href attribute. You can also specify
        target, rel and download similar to native anchor tags.

```html
<m3e-nav-bar>
  <m3e-nav-item href="https://www.google.com" target="_blank">
    <m3e-icon slot="icon" name="news"></m3e-icon>News
  </m3e-nav-item>
</m3e-nav-bar>
```

### Accessibility

Navigation bars are given ARIA role="navigation", indicating that the region serves as a
        navigational landmark and helps assistive technologies identify it as a container for site or app navigation
        links. Always provide an accessible label via aria-label or aria-labelledby.

Items are given the ARIA role button, indicating they are clickable elements that trigger actions
        and aria-current="true" is used to convey the selected state.

Icons slots have aria-hidden="true" to ensure icons are always hidden from assistive technologies.

When disabling using either the disabled or disabled-interactive attribute,
        aria-disabled="true" is used to convey to assistive technologies that the item is disabled. If
        disabled using disabled-interactive, tabindex is retained to convey that the item
        continues to be interactive.

When href is specified, the ARIA role link is used instead of button to
        convey the item provides an interactive reference to a resource. In addition, the component presents an internal
        anchor, hidden from assistive technologies, used to invoke native browser features such a context menu options
        and tooltips.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/nav-bar.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/layout": "/node_modules/@m3e/web/dist/core-layout.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #breakpointUnobserve |  | `() => void | undefined` | `` |  |
| _mode |  | `Exclude<NavBarMode, "auto"> | undefined` | `` |  |
| mode | mode | `NavBarMode` | `"compact"` | The mode in which items in the bar are presented. |
| items |  | `readonly M3eNavItemElement[]` | `` | The items of the bar. |
| selected |  | `M3eNavItemElement | null` | `` | The selected item. |
| currentMode |  | `Exclude<NavBarMode, "auto">` | `` | The current mode applied to the bar. |
| [_wasConnected] |  | `boolean` | `false` |  |
| formAssociated |  | `` | `formAssociated` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the items of the bar. |

#### Events

| Name | Description |
| --- | --- |
| change | Emitted when the selected state of an item changes. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-nav-bar-height | `` | Height of the navigation bar. |
| --m3e-nav-bar-container-color | `` | Background color of the navigation bar container. |
| --m3e-nav-bar-vertical-item-width | `` | Minimum width of vertical nav items. |



---

## Nav Menu


The m3e-nav-menu component is a hierarchical menu optimized for sidebars and drawers on larger
        devices. It enables users to explore nested menu structures and seamlessly switch between application views.

```javascript
import "@m3e/web/nav-menu";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Multilevel menus

Use the m3e-nav-menu and m3e-nav-menu-item to create a multilevel navigation menu.

Use the label slot of a m3e-nav-menu-item to specify an item's label. In addition, use
        the icon slot to include an icon before the item's label and use the badge slot to
        specify to specify a compact status indicator or supplementary text.

To create multiple levels, nest one or more m3e-nav-menu-item components.

```html
<m3e-nav-menu>
  <m3e-nav-menu-item open>
    <m3e-icon slot="icon" name="rocket_launch" aria-hidden="true"></m3e-icon>
    <span slot="label">Getting Started</span>
    <m3e-nav-menu-item>
      <m3e-icon slot="icon" name="widgets" aria-hidden="true"></m3e-icon>
      <span slot="label">Overview</span>
    </m3e-nav-menu-item>
    <!-- Additional items omitted for brevity -->;
  </m3e-nav-menu-item>
  <m3e-nav-menu-item>
    <span slot="label">Actions</span>
    <!-- Items omitted for brevity -->;
  </m3e-nav-menu-item>
</m3e-nav-menu>
```

#### Grouping top-level items

You can use a m3e-nav-menu-item-group to group top-level items in a menu. Use the
        label slot to specify a group's label. Use a m3e-divider to separate groups in a menu.
        See Divider for more information.

```html
<m3e-nav-menu>
  <m3e-nav-menu-item-group>
    <m3e-heading slot="label" variant="label" size="large">Mail</m3e-heading>
    <m3e-nav-menu-item>
      <m3e-icon slot="icon" name="mail"></m3e-icon>
      <span slot="label">Inbox</span>
      <span slot="badge">24</span>
    </m3e-nav-menu-item>
    <!-- Additional items omitted for brevity -->
  </m3e-nav-menu-item-group>
  <m3e-divider></m3e-divider>
  <m3e-nav-menu-item-group>
    <m3e-heading slot="label" variant="label" size="large">Personal folders</m3e-heading>
    <!-- Items omitted for brevity -->;
  </m3e-nav-menu-item-group>
</m3e-nav-menu>
```

#### Disabling

Use the disabled attribute of a m3e-nav-menu-item to disable the item and any
        children. Disabling an item with children will not automatically close it.

```html
<m3e-nav-menu>
  <m3e-nav-menu-item open disabled>
    <m3e-icon slot="icon" name="rocket_launch" aria-hidden="true"></m3e-icon>
    <span slot="label">Getting Started</span>
    <m3e-nav-menu-item>
      <m3e-icon slot="icon" name="widgets" aria-hidden="true"></m3e-icon>
      <span slot="label">Overview</span>
    </m3e-nav-menu-item>
    <!-- Additional items omitted for brevity -->;
  </m3e-nav-menu-item>
  <m3e-nav-menu-item open>
    <span slot="label">Actions</span>
    <m3e-nav-menu-item disabled><span slot="label">Button</span></m3e-nav-menu-item>
    <!-- Additional items omitted for brevity -->;
  </m3e-nav-menu-item>
</m3e-nav-menu>
```

### Accessibility

Nav menus are given ARIA role="tree", and items are assigned role="treeitem",
        indicating a structured, hierarchical navigation model that supports keyboard interaction, semantic grouping,
        and accessible labeling. Expandable items use aria-expanded to indicate visibility of nested
        content, and current items may use aria-current to signal the active page or view.

Focus is managed on the m3e-nav-menu container using tabindex="0", and the currently
        active item is referenced via aria-activedescendant, which points to the ID of the focused
        m3e-nav-menu-item. This enables roving focus without shifting DOM focus, ensuring accessible
        keyboard navigation and consistent screen reader feedback.

Groups are given ARIA role="group", indicating that their contents form a semantic unit within the
        navigation tree and are labeled by the content of the group's label slot.

Icons and dividers are given aria-hidden="true" ensure they're treated as purely decorative and
        excluded from the accessibility tree.

Disabling an item sets aria-disabled="true" signaling to assistive technologies that the item is
        not interactive.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/nav-menu.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| __nextId |  | `number` | `0` |  |
| #ignoreFocusVisible |  | `boolean` | `false` |  |
| #ignoreFocus |  | `boolean` | `false` |  |
| [selectionManager] |  | `` | `` |  |
| #keyDownHandler |  | `` | `` |  |
| #keyUpHandler |  | `` | `` |  |
| #pointerDownHandler |  | `` | `` |  |
| selected |  | `M3eNavMenuItemElement | null` | `` | The selected item of the menu. |
| items |  | `readonly M3eNavMenuItemElement[]` | `` | All the items of the menu. |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the items of the menu. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-nav-menu-padding-top | `` | Top padding for the menu. |
| --m3e-nav-menu-padding-bottom | `` | Bottom padding for the menu. |
| --m3e-nav-menu-padding-left | `` | Left padding for the menu. |
| --m3e-nav-menu-padding-right | `` | Right padding for the menu. |
| --m3e-nav-menu-divider-margin | `` | Margin for divider elements in the menu. |
| --m3e-nav-menu-scrollbar-width | `` | Width of the menu scrollbar. |
| --m3e-nav-menu-scrollbar-color | `` | Color of the menu scrollbar. |



---

## Nav Rail


The m3e-nav-rail extends Nav Bar to provide a vertical
        bar, typically used on larger devices, that allows a user to switch between views.

```javascript
import "@m3e/web/nav-rail";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Modes

The m3e-nav-rail supports three modes: compact (default), expanded, and
        auto. In a compact mode, items are oriented vertically. When extended, items are oriented
        horizontally. Using auto, the orientation is responsive and determined by viewport size. Use the
        mode attribute to change a bar's mode.

The following example illustrates a common layout.

```html
<m3e-nav-rail id="nav-rail">
  <m3e-icon-button toggle>
    <m3e-icon name="menu"></m3e-icon>
    <m3e-icon slot="selected" name="menu_open"></m3e-icon>
    <m3e-nav-rail-toggle for="nav-rail"></m3e-nav-rail-toggle>
  </m3e-icon-button>
  <m3e-fab size="small">
    <m3e-icon name="edit"></m3e-icon>
    <span slot="label">Extended</span>
  </m3e-fab>
  <m3e-nav-item><m3e-icon slot="icon" name="news"></m3e-icon>News</m3e-nav-item>
  <m3e-nav-item><m3e-icon slot="icon" name="globe"></m3e-icon>Global</m3e-nav-item>
  <m3e-nav-item><m3e-icon slot="icon" name="star"></m3e-icon>For you</m3e-nav-item>
  <m3e-nav-item><m3e-icon slot="icon" name="newsstand"></m3e-icon>Trending</m3e-nav-item>
</m3e-nav-rail>
```

#### Items

As illustrated above, items are specified using the m3e-nav-item component. Use the default slot to
        specify an item's label and use the icon slot to specify an icon.

```html
<m3e-nav-item><m3e-icon slot="icon" name="news"></m3e-icon>News</m3e-nav-item>
```

#### Selection

The m3e-nav-rail only supports single-select. Use the selected attribute of
        m3e-nav-item to specify which item in a rail is selected. When clicked, a cancellable
        input event is emitted followed by a change event. To cancel selection change, call
        preventDefault during input.

In addition, you can use the selected-icon slots to specify an alternate icon when selected. When
        using the m3e-icon to present icons, the icon will automatically be filled when an item is
        selected.

#### Disabling

Use the disabled attribute to disable an item. By default, disabled items are not focusable with
        the keyboard. You can use the disabled-interactive attribute to support
        focusability of disabled controls
        to increase their discoverability.

#### Links

Items can also behave like links by specifying a URL using the href attribute. You can also specify
        target, rel and download similar to native anchor tags.

### Accessibility

Navigation rails are given ARIA role="navigation", indicating that the region serves as a
        navigational landmark and helps assistive technologies identify it as a container for site or app navigation
        links. Always provide an accessible label via aria-label or aria-labelledby.

Items are given the ARIA role button, indicating they are clickable elements that trigger actions
        and aria-current="true" is used to convey the selected state.

Icons slots have aria-hidden="true" to ensure icons are always hidden from assistive technologies.

When disabling using either the disabled or disabled-interactive attribute,
        aria-disabled="true" is used to convey to assistive technologies that the item is disabled. If
        disabled using disabled-interactive, tabindex is retained to convey that the item
        continues to be interactive.

When href is specified, the ARIA role link is used instead of button to
        convey the item provides an interactive reference to a resource. In addition, the component presents an internal
        anchor, hidden from assistive technologies, used to invoke native browser features such a context menu options
        and tooltips.

Rail toggles use aria-controls to associate its parenting element with the rail, and dynamically
        update aria-expanded to indicate whether the rail is expanded.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/nav-rail.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/layout": "/node_modules/@m3e/web/dist/core-layout.js",
      "@m3e/web/nav-bar": "/node_modules/@m3e/web/nav-bar.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #focusKeyManager |  | `` | `` |  |
| #keyDownHandler |  | `` | `` |  |
| [_wasConnected] |  | `boolean` | `false` |  |
| formAssociated |  | `` | `formAssociated` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |
| #breakpointUnobserve |  | `() => void | undefined` | `` |  |
| _mode |  | `Exclude<NavBarMode, "auto"> | undefined` | `` |  |
| mode | mode | `NavBarMode` | `"compact"` | The mode in which items in the bar are presented. |
| items |  | `readonly M3eNavItemElement[]` | `` | The items of the bar. |
| selected |  | `M3eNavItemElement | null` | `` | The selected item. |
| currentMode |  | `Exclude<NavBarMode, "auto">` | `` | The current mode applied to the bar. |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the items of the bar. |

#### Events

| Name | Description |
| --- | --- |
| change | Emitted when the selected state of an item changes. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-nav-rail-top-space | `` | Top block padding for the nav rail. |
| --m3e-nav-rail-bottom-space | `` | Bottom block padding for the nav rail. |
| --m3e-nav-rail-compact-width | `` | Width of the nav rail in compact mode. |
| --m3e-nav-rail-expanded-inline-padding | `` | Inline padding for expanded nav rail. |
| --m3e-nav-rail-expanded-min-width | `` | Minimum width of the nav rail in expanded mode. |
| --m3e-nav-rail-expanded-max-width | `` | Maximum width of the nav rail in expanded mode. |
| --m3e-nav-rail-expanded-item-height | `` | Height of nav items in expanded mode. |
| --m3e-nav-rail-button-item-space | `` | Space below icon buttons and FABs. |
| --m3e-nav-rail-expanded-icon-button-inset | `` | Inset for icon buttons in expanded mode. |
| --m3e-nav-bar-height | `` | Height of the navigation bar. |
| --m3e-nav-bar-container-color | `` | Background color of the navigation bar container. |
| --m3e-nav-bar-vertical-item-width | `` | Minimum width of vertical nav items. |



---

## Paginator


The m3e-paginator component is a compact, accessible paginator control for navigating paged data
        sets. It provides semantic first/previous/next/last navigation controls and an optional page-size selector.

```javascript
import "@m3e/web/paginator";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Basic usage

At minimum, you must specify the total number of items being paged and the page size. Use the
        length and page-size attributes of the m3e-paginator component,
        respectively. By default, page-size is set to 50.

When a user interacts with the paginator, it emits a page event. This event can be used to update
        any associated data view and includes the following properties:

```html
<m3e-paginator length="100"></m3e-paginator>
```

#### Page sizes

The page-sizes attribute lets you define which page size options are available to users. It accepts
        a comma-separated list of values and may include "all". By default, page-sizes is set
        to "5,10,25,50,100".

The current page-size will always appear in the dropdown, event if its not included in
        page-sizes.

When page-size is set to "all", the range label and navigation actions are hidden.

```html
<m3e-paginator length="100" page-sizes="10,50,all" page-size="all"></m3e-paginator>
```

#### Navigation actions

By default, the first and last page buttons are hidden. Use the show-first-last-buttons attribute
        to show them.

```html
<m3e-paginator length="100" show-first-last-buttons></m3e-paginator>
```

### Accessibility

The paginator uses ARIA role="group" to semantically group its child controls. You must add an
        aria-label or aria-labelledby attribute to each m3e-paginator with a
        label that describes the content controlled by the pagination control.

You can use the first-page-label, previous-page-label, next-page-label,
        and last-page-label attributes to change the accessible labels of navigation actions.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/paginator.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/anchoring": "/node_modules/@m3e/web/dist/core-anchoring.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js",
      "@m3e/web/core/platform": "/node_modules/@m3e/web/dist/core-platform.js",
      "@m3e/web/form-field": "/node_modules/@m3e/web/dist/form-field.js",
      "@m3e/web/select": "/node_modules/@m3e/web/dist/select.js",
      "@m3e/web/option": "/node_modules/@m3e/web/dist/option.js",
      "@m3e/web/icon-button": "/node_modules/@m3e/web/dist/icon-button.js",
      "@m3e/web/tooltip": "/node_modules/@m3e/web/dist/tooltip.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| __nextId |  | `number` | `0` |  |
| #pageSizeLabelId |  | `` | ``m3e-paginator-page-size-label-${M3ePaginatorElement.__nextId++}`` |  |
| #defaultRangeLabelFormatter |  | `` | `` |  |
| disabled | disabled | `boolean` | `false` | Whether the element is disabled. |
| pageIndex | page-index | `number` | `0` | The zero-based page index of the displayed list of items. |
| length | length | `number` | `0` | The length of the total number of items which are being paginated. |
| pageSize | page-size | `number | "all"` | `50` | The number of items to display in a page. |
| pageSizes | page-sizes | `string` | `"5,10,25,50,100"` | A comma separated list of available page sizes. |
| hidePageSize | hide-page-size | `boolean` | `false` | Whether to hide page size selection. |
| showFirstLastButtons | show-first-last-buttons | `boolean` | `false` | Whether to show first/last buttons. |
| itemsPerPageLabel | items-per-page-label | `string` | `"Items per page:"` | The label for the page size selector. |
| previousPageLabel | previous-page-label | `string` | `"Previous page"` | The accessible label given to the button used to move to the previous page. |
| nextPageLabel | next-page-label | `string` | `"Next page"` | The accessible label given to the button used to move to the next page. |
| firstPageLabel | first-page-label | `string` | `"First page"` | The accessible label given to the button used to move to the first page. |
| lastPageLabel | last-page-label | `string` | `"Last page"` | The accessible label given to the button used to move to the last page. |
| pageSizeVariant | page-size-variant | `FormFieldVariant` | `"outlined"` | The appearance variant of the page size field. |
| pageCount |  | `number` | `` | The total number of pages. |
| hasPreviousPage |  | `boolean` | `` | Whether a previous page can be displayed. |
| hasNextPage |  | `boolean` | `` | Whether a next page can be displayed. |
| rangeLabelFormatter |  | `(pageIndex: number, pageSize: number | "all", length: number) => string | undefined` | `` | A function used to format the range label. |

#### Slots

| Name | Description |
| --- | --- |
| first-page-icon | Slot for a custom first-page icon. |
| previous-page-icon | Slot for a custom previous-page icon. |
| next-page-icon | Slot for a custom next-page icon. |
| last-page-icon | Slot for a custom last-page icon. |

#### Events

| Name | Description |
| --- | --- |
| page | Emitted when a user selects a different page size or navigates to another page. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-paginator-font-size | `` | The font size used for paginator text. |
| --m3e-paginator-font-weight | `` | The font weight used for paginator text. |
| --m3e-paginator-line-height | `` | The line height used for paginator text. |
| --m3e-paginator-tracking | `` | The letter-spacing used for paginator text. |



---

## Progress Indicator


The m3e-linear-progress-indicator and m3e-circular-progress-indicator components
        provide accessible, animated progress indicators for tracking the completion of tasks or processes.

```javascript
import "@m3e/web/progress-indicator";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Circular

Use the m3e-circular-progress-indicator to present a circular indicator of progress and activity.
        This component supports two modes (determinate and indeterminate) and two appearance variants (flat
        and wavy). Use the variant attribute to change the appearance.

##### Determinate

By default, circular progress indicators are determinate. Use the
        value attribute to indicate completion percentage and use max to specify the total
        number of steps or units of progress. In addition, you can provide content in the default slot.

```html
<m3e-circular-progress-indicator value="25">25</m3e-circular-progress-indicator>
<m3e-circular-progress-indicator variant="wavy" value="25">25</m3e-circular-progress-indicator>
```

##### Indeterminate

Use the indeterminate attribute to change the mode to indeterminate. In this mode,
        value and max are ignored.

```html
<m3e-circular-progress-indicator indeterminate></m3e-circular-progress-indicator>
<m3e-circular-progress-indicator variant="wavy" indeterminate></m3e-circular-progress-indicator>
```

#### Linear

Use the m3e-linear-progress-indicator to present a horizontal bar for indicating progress and
        activity. This component supports four modes: determinate (default), indeterminate,
        buffer, and query.

Use the mode attribute to change the mode. As with a circular indicator, use
        variant to set the appearance to either flat (default) or wavy.

##### Determinate

Use the determinate mode where the percentage of the operation complete is known. Use the
        value attribute to indicate completion percentage and use max to specify the total
        number of steps or units of progress. This is the default mode.

When using the wavy variant, the indicator transitions to the flat appearance automatically when
        progress reaches 100%.

```html
<m3e-linear-progress-indicator value="25"></m3e-linear-progress-indicator>
<m3e-linear-progress-indicator variant="wavy" value="25"></m3e-linear-progress-indicator>
```

##### Indeterminate

Use the indeterminate mode to express that something is happening, but without conveying discrete
        progress. In this mode, value and max are ignored.

```html
<m3e-linear-progress-indicator mode="indeterminate"></m3e-linear-progress-indicator>
<m3e-linear-progress-indicator variant="wavy" mode="indeterminate"></m3e-linear-progress-indicator>
```

##### Buffer

Use the buffer mode to indicate some activity or loading from the server. In this mode,
        value determines the progress of the primary bar while the buffer-value attribute is
        used to show buffering progress.

As with determinate mode, when using the wavy variant, the indicator transitions to
        the flat appearance automatically when progress reaches 100%.

```html
<m3e-linear-progress-indicator mode="buffer" value="10" buffer-value="25"></m3e-linear-progress-indicator>
<m3e-linear-progress-indicator variant="wavy" mode="buffer" value="10" buffer-value="25"></m3e-linear-progress-indicator>
```

##### Query

Use the query mode to indicate pre-loading before the actual loading starts. In this mode,
        value and max are ignored.

```html
<m3e-linear-progress-indicator mode="query"></m3e-linear-progress-indicator>
<m3e-linear-progress-indicator variant="wavy" mode="query"></m3e-linear-progress-indicator>
```

### Accessibility

Progress indicators implement the ARIA role="progressbar" pattern. They set
        aria-valuemin to 0, aria-valuenow to value, and
        aria-valuemax to max.

Always provide an accessible label via aria-label or aria-labelledby for each progress
        indicator.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/progress-indicator.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.





---

## Radio Group


The m3e-radio-group and m3e-radio components enable single-choice selection within a
        set of mutually exclusive options.

```javascript
import "@m3e/web/radio-group";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Radio groups

Radios are typically placed inside a m3e-radio-group.

```html
<m3e-radio-group>
  <label><m3e-radio value="1"></m3e-radio> Option 1</label>
  <label><m3e-radio value="2"></m3e-radio> Option 2</label>
  <label><m3e-radio value="3"></m3e-radio> Option 3</label>
  <label><m3e-radio value="4"></m3e-radio> Option 4</label>
</m3e-radio-group>
```

#### Labels

Associate a label with a radio using the label element. In addition, radio groups can also be
        labelled using a label.

```html
<label for="radio-group">Select an option</label>
<m3e-radio-group id="radio-group">
  <label><m3e-radio value="1"></m3e-radio> Option 1</label>
  <!-- Additional radios omitted for brevity -->
</m3e-radio-group>
```

#### Form Associated

Radios participate in form submission as a
        form-associated custom element
        (FACE), contributing its state to the form data. The name attribute defines the key under which the
        radio's value is submitted in a form. When checked and not disabled, value (defaults to
        "on") is submitted.

Radios honor the disabled state as a property-only control. When disabled at
        runtime, it does not sprout a disabled attribute into the DOM.

When using a radio group, the group's name is propagated to all nested radios.

#### Disabling

Use the disabled attribute to disable an individual radio or a entire radio group. Associated
        labels are automatically styled to show disabled.

The following example illustrates disabling individual radios in a group.

```html
<label for="radio-group">Select an option</label>
<m3e-radio-group id="radio-group">
  <label><m3e-radio disabled value="1"></m3e-radio> Option 1</label>
  <!-- Additional radios omitted for brevity -->
</m3e-radio-group>
```

The next example illustrates disabling an entire group.

```html
<label for="radio-group">Select an option</label>
<m3e-radio-group id="radio-group" disabled>
  <label><m3e-radio value="1"></m3e-radio> Option 1</label>
  <!-- Additional radios omitted for brevity -->
</m3e-radio-group>
```

#### Required

Use the required attribute of a radio group to require an option to be checked. Associated labels
        are automatically styled to show the validity state.

In the example below, press TAB to enter the radio group, then TAB again to exit without making a selection to
        see how validation is trigger. Selecting a radio will revalidate.

```html
<label for="radio-group">Select an option</label>
<m3e-radio-group id="radio-group" required>
  <label><m3e-radio value="1"></m3e-radio> Option 1</label>
  <!-- Additional radios omitted for brevity -->
</m3e-radio-group>
```

### Accessibility

Each radio group is assigned role="radiogroup" to signal a related set of options, while individual
        radios receive role="radio" to indicate their participation in the group. This ensures screen
        readers can convey the correct context and selection state to users.

The aria-checked attribute reflects whether a radio is currently selected within its group. When a
        radio is checked, aria-checked="true" is exposed to assistive technologies; otherwise, it is
        "false".

When disabled using the disabled attribute, aria-disabled="true" is used to convey to
        assistive technologies that the radio is disabled. When disabled at runtime, it does not sprout a
        disabled attribute into the DOM.

When a radio group is disabled, aria-disabled is not applied to the group. Instead, the disabled
        state is reflected by applying aria-disabled="true" to each nested radio, ensuring assistive
        technologies correctly interpret the non-interactive status of individual options.

When a radio group is marked as required using the required attribute,
        aria-required="true"is applied to the group. This communicates to assistive technologies that a
        selection is mandatory. The aria-required="true" attribute is not propagated to individual radios,
        as the requirement applies to the group as a whole, not each option.

Always provide an accessible label via aria-label or aria-labelledby for radios and
        radio groups without descriptive text content

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/radio-group.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #directionalitySubscription |  | `() => void | undefined` | `` |  |
| #focusOutHandler |  | `` | `` |  |
| radios |  | `readonly M3eRadioElement[]` | `` | The radios in the group. |
| selected |  | `M3eRadioElement | null` | `` | The selected radio. |
| value |  | `string | null` | `` | The selected value of the radio group. |
| formAssociated |  | `boolean` | `true` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_eventHandler] |  | `` | `` |  |
| labels |  | `NodeListOf<HTMLLabelElement>` | `` | The label elements that the element is associated with. |
| dirty |  | `boolean` | `` | Whether the user has modified the value of the element. |
| pristine |  | `boolean` | `` | Whether the user has not modified the value of the element. |
| touched |  | `boolean` | `` | Whether the user has interacted when the element. |
| untouched |  | `boolean` | `` | Whether the user has not interacted when the element. |
| required | required | `boolean` | `false` | Whether a value is required for the element. |
| optional |  | `` | `` | Whether a value is not required for the element. |
| [_validityMessage] |  | `string | undefined` | `` |  |
| willValidate |  | `boolean` | `` | Whether the element is a submittable element that is a candidate for constraint validation. |
| validity |  | `ValidityState` | `` | The validity state of the element. |
| validationMessage |  | `string` | `` | The error message that would be displayed if the user submits the form, or an empty string if no error message. |
| [_defaultValue] |  | `unknown` | `` |  |
| [_defaultIndeterminate] |  | `boolean` | `false` |  |
| [_formDisabled] |  | `boolean` | `false` |  |
| form |  | `HTMLFormElement | null` | `` | The `HTMLFormElement` associated with this element. |
| name | name | `` | `` | The name that identifies the element when submitting the associated form. |
| disabled | disabled | `boolean` | `false` | Whether the element is disabled. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the radio buttons of the group. |

#### Events

| Name | Description |
| --- | --- |
| change | Emitted when the checked state of a radio button changes. |



---

## Search


The m3e-search-bar and m3e-search-view components provide a Material 3 expressive
        search experience. The search bar offers a prominent entry point for text input, while the search view presents
        suggestions, history, and results in contained, docked, or full screen configurations.

```javascript
import "@m3e/web/search";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Search bar

Use the m3e-search-bar as the entry point for search. It provides the interactive affordance that
        activates search, but does not display results. To present suggestions, history, or results, use
        m3e-search-view, which provides a complete search experience.

##### Anatomy

The m3e-search-bar exposes the following named slots:

##### Clearable

Use the clearable attribute to control whether the bar displays a clear button. When activated,
        this button clears the input and emits a clear event.

##### Typical usage

The following example illustrates typical usage of a m3e-search-bar with a leading icon and the
        ability to clear the current search text.

```html
<m3e-search-bar clearable>
  <m3e-icon name="search" slot="leading"></m3e-icon>
  <input slot="input" placeholder="Search..." />
</m3e-search-bar>
```

#### Search view

Use the m3e-search-view to display search suggestions and results. Unlike
        m3e-search-bar, which only provides the entry point, the search view presents the results of a
        search.

##### Anatomy

The m3e-search-view exposes the following named slots:

##### Modes

Use the mode attribute to control how results are presented. Supported values include
        fullscreen, docked (default), and auto, which selects the appropriate
        mode based on the current viewport breakpoint.

The following example illustrates the docked mode. In this mode, the search view appears as a
        surface anchored to the search bar, allowing users to explore results while maintaining context within the
        surrounding layout.

```html
<m3e-search-view mode="docked">
  <input slot="input" placeholder="Search..." />
  <m3e-list>
    <m3e-list-item>Result One</m3e-list-item>
    <m3e-list-item>Result Two</m3e-list-item>
    <m3e-list-item>Result Three</m3e-list-item>
  </m3e-list>
</m3e-search-view>
```

The next example illustrates the fullscreen mode. In this mode, the search view occupies the entire
        viewport, creating an immersive, focused search that temporarily replaces the surrounding UI.

```html
<m3e-search-view mode="fullscreen">
  <input slot="input" placeholder="Search..." />
  <!-- Results omitted for brevity -->
</m3e-search-view>
```

##### Appearance variants

Use the contained attribute to a persistent, filled search container when open.

The following example illustrates use of contained in the docked mode.

```html
<m3e-search-view mode="docked" contained>
  <input slot="input" placeholder="Search..." />
  <!-- Results omitted for brevity -->
</m3e-search-view>
```

The next example illustrates use of contained in the fullscreen mode.

```html
<m3e-search-view mode="fullscreen" contained>
  <input slot="input" placeholder="Search..." />
  <!-- Results omitted for brevity -->
</m3e-search-view>
```

##### Loading results

The m3e-search-view emits a query event that can be used to load results. The event
        fires under the following conditions:

In addition, a clear event is emitted when the user clicks the clear button. This action also
        triggers a query event first, followed by clear, reflecting the component's input →
        query → clear event sequence.

##### Hiding the search icon

While its typical to show a search icon, you can use the hide-search-icon attribute to hide it when
        a search view is closed.

```html
<m3e-search-view mode="docked" hide-search-icon>
  <input slot="input" placeholder="Search..." />
  <!-- Results omitted for brevity -->
</m3e-search-view>
```

### Accessibility

The search bar automatically normalizes its slotted input to ensure correct search semantics across
        browsers and assistive technologies. It applies role="searchbox", inputmode="search",
        and type="text" when not already specified. Additionally, aria-haspopup="dialog" is
        applied to inform assistive technologies that activating the input will open a dialog, allowing screen readers
        to anticipate the resulting change in context.

When open, the overlay region of the search view is given ARIA role="dialog" indicating that it is
        a dedicated search surface. The dialog is labeled by its header via aria-labelledby, allowing
        assistive technologies to announce the search context clearly. aria-modal="true" is used to
        indicate only the content in the dialog can be interacted with.

The search view does not automatically announce dynamic updates. Instead, you are responsible for sending short,
        textual updates to a dedicatedaria-live="polite" element when search results change. This ensures
        assistive technologies receive meaningful feedback without re-announcing the full list of results.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/search.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/anchoring": "/node_modules/@m3e/web/dist/core-anchoring.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js"
      "@m3e/web/core/layout": "/node_modules/@m3e/web/dist/core-layout.js"
      "@m3e/web/icon-button": "/node_modules/@m3e/web/dist/icon-button.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.





---

## Segmented Button


The m3e-segmented-button component allows users to select one or more options from a horizontal
        group.

```javascript
import "@m3e/web/segmented-button";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Anatomy

A segmented button is defined using the m3e-segmented-button component, which serves as a semantic
        container for a set of interactive segments. Each segment is represented by a
        m3e-button-segment component, allowing users to select from multiple related options within a
        unified control.

```html
<m3e-segmented-button>
  <m3e-button-segment checked>8 oz</m3e-button-segment>
  <!-- Additional segments omitted for brevity -->
</m3e-segmented-button>
```

#### Icons

Use the icon slot of the m3e-button-segment to present an icon before a segment's
        label.

When selected, a segments's icon is replaced with a check icon.

```html
<m3e-segmented-button>
  <m3e-button-segment>
    <m3e-icon slot="icon" name="palette"></m3e-icon>Design
  </m3e-button-segment>
  <!-- Additional segments omitted for brevity -->
</m3e-segmented-button>
```

#### Selection

Segmented buttons support both single-select and multi-select modes. Use the
        multi attribute of m3e-segmented-button to allow multiple segments to be selected
        simultaneously.

Use the checked attribute to control the selected state of a m3e-button-segment. When
        clicked, a cancellable input event is emitted followed by a change event. To cancel
        selection change, call preventDefault during input.

```html
<m3e-segmented-button multi>
  <m3e-button-segment checked>8 oz</m3e-button-segment>
  <m3e-button-segment checked>12 oz</m3e-button-segment>
  <!-- Additional segments omitted for brevity -->
</m3e-segmented-button>
```

#### Disabling

Use the disabled attribute to disable an individual segment.

```html
<m3e-segmented-button>
  <m3e-button-segment disabled>
    <m3e-icon slot="icon" name="palette"></m3e-icon>Design
  </m3e-button-segment>
  <!-- Additional segments omitted for brevity -->
</m3e-segmented-button>
```

You can also use the disabled attribute of m3e-segmented-button to disable the button
        in its entirety.

```html
<m3e-segmented-button disabled>
  <m3e-button-segment>
    <m3e-icon slot="icon" name="palette"></m3e-icon>Design
  </m3e-button-segment>
  <!-- Additional segments omitted for brevity -->
</m3e-segmented-button>
```

#### Hiding the selection indicator

Use the hide-selection-indicator attribute of m3e-segmented-button to hide selection
        indicators. If a segment has an icon via use of the icon slot, the icon is retained upon selection.

```html
<m3e-segmented-button hide-selection-indicator>
  <!-- Segments omitted for brevity -->
</m3e-segmented-button>
```

#### Form Associated

Segmented buttons can participate in form submission as a
        form-associated custom element
        (FACE), contributing its state to the form data. The name attribute defines the key under which the
        component's value is submitted in a form. The button's value is determined by selected segments. You can use the
        value of a m3e-button-segment to control a segments's value. When multiple segments
        are selected, form data will include multiple entries keyed by the same name.

The component honors the disabled state (on the segmented button itself) as a
        property-only control. When disabled at runtime, it does not sprout a
        disabled attribute into the DOM.

### Accessibility

Segmented buttons are given the ARIA role="radiogroup" and segments are given
        role="radio" for single-select buttons. For multi-select, buttons are given
        role="group" and segments are given role="button". When selected, the segments's
        selection state is reflected using aria-checked for single-select buttons and
        aria-pressed for multi-select buttons.

For disabled single-select segmented buttons, aria-disabled is not applied to the button. Instead,
        the disabled state is reflected by applying aria-disabled="true" to each nested segment, ensuring
        assistive technologies correctly interpret the non-interactive status of individual options. For disabled
        multi-select segmented buttons, aria-disabled is applied to the button as well as individual
        segments. When a segmented button is disabled at runtime, it does not sprout a
        disabled attribute into the DOM.

Always provide an accessible label via aria-label or aria-labelledby for each
        segmented button.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/segmented-button.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #directionalitySubscription |  | `() => void | undefined` | `` |  |
| multi | multi | `boolean` | `false` | Whether multiple options can be selected. |
| hideSelectionIndicator | hide-selection-indicator | `boolean` | `false` | Whether to hide the selection indicator. |
| segments |  | `readonly M3eButtonSegmentElement[]` | `` | The segments of the button. |
| selected |  | `readonly M3eButtonSegmentElement[]` | `` | The selected segment(s) of the button. |
| value |  | `string | readonly string[] | null` | `` | The selected (enabled) value(s) of the button. |
| formAssociated |  | `boolean` | `true` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_eventHandler] |  | `` | `` |  |
| labels |  | `NodeListOf<HTMLLabelElement>` | `` | The label elements that the element is associated with. |
| dirty |  | `boolean` | `` | Whether the user has modified the value of the element. |
| pristine |  | `boolean` | `` | Whether the user has not modified the value of the element. |
| touched |  | `boolean` | `` | Whether the user has interacted when the element. |
| untouched |  | `boolean` | `` | Whether the user has not interacted when the element. |
| [_defaultValue] |  | `unknown` | `` |  |
| [_defaultIndeterminate] |  | `boolean` | `false` |  |
| [_formDisabled] |  | `boolean` | `false` |  |
| form |  | `HTMLFormElement | null` | `` | The `HTMLFormElement` associated with this element. |
| name | name | `` | `` | The name that identifies the element when submitting the associated form. |
| disabled | disabled | `boolean` | `false` | Whether the element is disabled. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the segments of the button. |

#### Events

| Name | Description |
| --- | --- |
| change | Emitted when the checked state of a segment changes. |
| input | Emitted when the checked state of a segment changes. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-segmented-button-start-shape | `` | Border radius for the first segment in a segmented button. |
| --m3e-segmented-button-end-shape | `` | Border radius for the last segment in a segmented button. |



---

## Select


The m3e-select component provides a form control for selecting a value from a set of predefined
        options.

```javascript
import "@m3e/web/select";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Basic usage

The following example illustrates use of a m3e-select in conjunction with the
        m3e-form-field. See Form Field for more information.

To define selectable options within a m3e-select, include one or more
        m3e-option elements as its children. Each m3e-option may specify a
        value attribute, which determines the programmatic value submitted when the option is selected. The
        textual content of the m3e-option element represents the label presented to the user in the
        dropdown interface.

```html
<m3e-form-field>
  <label slot="label" for="select">Favorite fruit</label>
  <m3e-select id="select">
    <m3e-option>Apples</m3e-option>
    <m3e-option>Oranges</m3e-option>
    <m3e-option>Bananas</m3e-option>
    <m3e-option>Grapes</m3e-option>
  </m3e-select>
</m3e-form-field>
```

#### Empty options

To define an empty option, include a m3e-option without a value or content. Alternatively, set the
        value attribute to "" and include descriptive content such as "None". This signals
        that no meaningful value has been selected. Empty options are commonly used to represent a placeholder or
        default state prior to user interaction.

```html
<m3e-form-field>
  <label slot="label" for="select">Favorite fruit</label>
  <m3e-select id="select">
    <m3e-option value="">None</m3e-option>  
    <m3e-option>Apples</m3e-option>
    <m3e-option>Oranges</m3e-option>
    <m3e-option>Bananas</m3e-option>
    <m3e-option>Grapes</m3e-option>
  </m3e-select>
</m3e-form-field>
```

#### Option groups

The m3e-optgroup component can be used to group common options under a subheading. The name of the
        group can be set using the label slot.

Nested groups are not supported—only a single level of grouping is permitted.

```html
<m3e-form-field>
  <label slot="label" for="select">Pokemon</label>
  <m3e-select id="select">
    <m3e-optgroup>
      <span slot="label">Grass</span>
      <m3e-option>Bulbasaur</m3e-option>
      <m3e-option>Oddish</m3e-option>
      <m3e-option>Bellsprout</m3e-option>
    </m3e-optgroup>
    <!-- Additional option groups omitted for brevity -->
  </m3e-select>
</m3e-form-field>
```

#### Selection

Selects support both single-select and multi-select modes. Use the
        multi attribute to allow multiple options to be selected simultaneously.

Use the selected attribute to control the selected state of a m3e-option. When
        clicked, a cancellable input event is emitted by the m3e-select followed by a
        change event. To cancel selection change, call preventDefault during
        input.

```html
<m3e-form-field>
  <label slot="label" for="select">Toppings</label>
  <m3e-select id="select" multi>
    <m3e-option selected>Extra cheese</m3e-option>
    <m3e-option selected>Mushroom</m3e-option>
    <!-- Additional option groups omitted for brevity -->
  </m3e-select>
</m3e-form-field>
```

#### Disabling

You can disable the entire select component or individual options by applying the
        disabled attribute to m3e-select or m3e-option, respectively.

```html
<m3e-form-field>
  <label slot="label" for="select">Favorite fruit</label>
  <m3e-select id="select" disabled>
    <m3e-option selected>Apples</m3e-option>
    <!-- Additional option groups omitted for brevity -->
  </m3e-select>
</m3e-form-field>
```

```html
<m3e-form-field>
  <label slot="label" for="select">Favorite fruit</label>
  <m3e-select id="select">
    <m3e-option disabled>Apples</m3e-option>
    <!-- Additional option groups omitted for brevity -->
  </m3e-select>
</m3e-form-field>
```

#### Required

Apply the required attribute to enforce selection. This ensures that users must choose at least one
        option before the field is considered valid. For multi-select configurations, at least one selected option
        satisfies the requirement.

```html
<m3e-form-field>
  <label slot="label" for="select">Favorite fruit</label>
  <m3e-select id="select" required>
    <m3e-option value="">None</m3e-option>  
    <m3e-option>Apples</m3e-option>
    <!-- Additional option groups omitted for brevity -->
  </m3e-select>
</m3e-form-field>
```

### Accessibility

The m3e-select component follows the ARIA combobox interaction pattern. Selects are
        given the ARIA role="combobox", while the dropdown panel applies role="listbox" to
        convey its structure to assistive technologies.

Options are given ARIA role="option", indicating that each item represents a selectable choice
        within a listbox context. This role enables assistive technologies to interpret and announce the options
        appropriately, supporting accessible navigation and selection behavior.

Option groups are given ARIA role="group", indicating that the grouped options form a semantically
        related set within the listbox. This role helps assistive technologies convey structural relationships between
        options, enhancing navigability and contextual understanding for screen reader users.

The aria-selected attribute reflects whether an option is currently selected. When an option is
        selected, aria-selected="true" is exposed to assistive technologies; otherwise, it is
        "false".

When disabled using the disabled attribute, aria-disabled="true" is used to convey to
        assistive technologies that an option or select is disabled. When a m3e-select is disabled at
        runtime, it does not sprout a disabled attribute into the DOM.

The aria-activedescendant attribute is applied to the m3e-select element to indicate
        which option is currently active within the listbox. Instead of moving DOM focus to each option, the select
        retains focus while updating aria-activedescendant to reference the id of the focused
        m3e-option. This approach preserves focus management and enables assistive technologies to announce
        the active option during keyboard navigation, ensuring accessible and predictable interaction.

The aria-owns and aria-controls attributes are applied to the
        m3e-select element to establish an explicit relationship with the listbox popup. Both attributes
        reference the id of the listbox container, ensuring assistive technologies recognize the connection
        between the trigger and the controlled content. While aria-controls indicates that the select
        governs the visibility and behavior of the listbox, aria-owns asserts DOM ownership when the
        listbox is rendered outside the select's subtree.

The aria-expanded attribute reflects the current state of the listbox popup. When the listbox is
        open, aria-expanded="true" is set on the m3e-select element; when collapsed, it is set
        to false. This dynamic state enables screen readers to announce whether the listbox is expanded or
        collapsed, supporting accessible navigation and interaction.

Because listbox is designed for single-item selection, you should avoid placing additional
        interactive elements—such as buttons, checkboxes, or toggles—inside m3e-option. Nesting interactive
        controls within options disrupts expected navigation and interferes with screen reader behavior.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/select.js"></script>
```

You also need a module script for @m3e/option due to it being a dependency.

```html
<script type="module" src="/node_modules/@m3e/web/dist/option.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/anchoring": "/node_modules/@m3e/web/dist/core-anchoring.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js",
      "@m3e/web/option": "/node_modules/@m3e/web/dist/option.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| __nextId |  | `number` | `0` |  |
| _options |  | `` | `new Array<M3eOptionElement>()` |  |
| #clone |  | `HTMLElement | undefined` | `` |  |
| #menu |  | `M3eOptionPanelElement | undefined` | `` |  |
| #ignoreKeyUp |  | `boolean` | `false` |  |
| #ignoreFocusVisible |  | `boolean` | `false` |  |
| #id |  | `` | ``m3e-select-${M3eSelectElement.__nextId++}`` |  |
| #listId |  | `` | ``${this.#id}-list`` |  |
| #clickHandler |  | `` | `` |  |
| #keyDownHandler |  | `` | `` |  |
| #keyUpHandler |  | `` | `` |  |
| #menuToggleHandler |  | `` | `` |  |
| #menuPointerDownHandler |  | `` | `` |  |
| #menuPointerUpHandler |  | `` | `` |  |
| #menuPressedOption |  | `M3eOptionElement | undefined` | `` |  |
| _listKeyManager |  | `` | `` |  |
| _focusRing |  | `M3eFocusRingElement | undefined` | `` |  |
| hideSelectionIndicator | hide-selection-indicator | `boolean` | `false` | Whether to hide the selection indicator for single select options. |
| multi | multi | `boolean` | `false` | Whether multiple options can be selected. |
| panelClass | panel-class | `string` | `""` | Class or list of classes to be applied to the select's overlay panel. |
| #options |  | `readonly M3eOptionElement[]` | `` |  |
| #selected |  | `readonly M3eOptionElement[]` | `` |  |
| options |  | `readonly M3eOptionElement[]` | `` | The options that can be selected. |
| selected |  | `readonly M3eOptionElement[]` | `` | The selected option(s). |
| value |  | `string | readonly string[] | null` | `` | The selected (enabled) value(s). |
| shouldLabelFloat |  | `boolean` | `` |  |
| #formField |  | `M3eFormFieldElement | null` | `` |  |
| [_tabindex] |  | `number` | `0` |  |
| formAssociated |  | `boolean` | `true` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_eventHandler] |  | `` | `` |  |
| labels |  | `NodeListOf<HTMLLabelElement>` | `` | The label elements that the element is associated with. |
| dirty |  | `boolean` | `` | Whether the user has modified the value of the element. |
| pristine |  | `boolean` | `` | Whether the user has not modified the value of the element. |
| touched |  | `boolean` | `` | Whether the user has interacted when the element. |
| untouched |  | `boolean` | `` | Whether the user has not interacted when the element. |
| required | required | `boolean` | `false` | Whether a value is required for the element. |
| optional |  | `` | `` | Whether a value is not required for the element. |
| [_validityMessage] |  | `string | undefined` | `` |  |
| willValidate |  | `boolean` | `` | Whether the element is a submittable element that is a candidate for constraint validation. |
| validity |  | `ValidityState` | `` | The validity state of the element. |
| validationMessage |  | `string` | `` | The error message that would be displayed if the user submits the form, or an empty string if no error message. |
| [_defaultValue] |  | `unknown` | `` |  |
| [_defaultIndeterminate] |  | `boolean` | `false` |  |
| [_formDisabled] |  | `boolean` | `false` |  |
| form |  | `HTMLFormElement | null` | `` | The `HTMLFormElement` associated with this element. |
| name | name | `` | `` | The name that identifies the element when submitting the associated form. |
| disabled | disabled | `boolean` | `false` | Whether the element is disabled. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the options of the select. |
| arrow | Renders the dropdown arrow. |
| value | Renders the selected value(s). |

#### Events

| Name | Description |
| --- | --- |
| change | Emitted when the selected state changes. |
| toggle |  |
| input | Emitted when the selected state changes. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-form-field-font-size | `` | The font size of the select control. |
| --m3e-form-field-font-weight | `` | The font weight of the select control. |
| --m3e-form-field-line-height | `` | The line height of the select control. |
| --m3e-form-field-tracking | `` | The letter spacing of the select control. |
| --m3e-select-container-shape | `` | The corner radius of the select container. |
| --m3e-select-disabled-color | `` | The text color when the select is disabled. |
| --m3e-select-disabled-color-opacity | `` | The opacity level applied to the disabled text color. |
| --m3e-select-icon-size | `` | The size of the dropdown arrow icon. |



---

## Shape


The m3e-shape component allows you to use abstract shapes thoughtfully to add emphasis and
        decorative flair, including built-in shape morphing.

```javascript
import "@m3e/web/shape";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Shapes

The m3e-shape allows you to easily use shapes from the
        Material Design 3 Shape Library to to add
        emphasis and decorative flair.

It supports 31 shapes, specified using the name attribute: 4-leaf-clover
4-sided-cookie, 6-sided-cookie, 7-sided-cookie,
        8-leaf-clover, 9-sided-cookie, 12-sided-cookie, arch,
        arrow, boom, bun, burst, circle,
        diamond, fan, flower, gem, ghost-ish,
        heart, hexagon, oval, pentagon, pill,
        pixel-circle, pixel-triangle, puffy, puffy-diamond,
        semicircle, slanted, soft-boom, soft-burst,
        square, sunny, triangle, and very-sunny.

```html
<m3e-shape name="12-sided-cookie"></m3e-shape>
<m3e-shape name="9-sided-cookie"></m3e-shape>
<m3e-shape name="8-leaf-clover"></m3e-shape>
<m3e-shape name="7-sided-cookie"></m3e-shape>
<m3e-shape name="6-sided-cookie"></m3e-shape>
<m3e-shape name="4-sided-cookie"></m3e-shape>
<m3e-shape name="4-leaf-clover"></m3e-shape>
<br />
<m3e-shape name="arch"></m3e-shape>
<m3e-shape name="arrow"></m3e-shape>
<m3e-shape name="boom"></m3e-shape>
<m3e-shape name="bun"></m3e-shape>
<m3e-shape name="diamond"></m3e-shape>
<m3e-shape name="fan"></m3e-shape>
<m3e-shape name="flower"></m3e-shape>
<br />
<m3e-shape name="gem"></m3e-shape>
<m3e-shape name="ghost-ish"></m3e-shape>
<m3e-shape name="heart"></m3e-shape>
<m3e-shape name="hexagon"></m3e-shape>
<m3e-shape name="pentagon"></m3e-shape>
<m3e-shape name="pill"></m3e-shape>
<m3e-shape name="pixel-circle"></m3e-shape>
<br />
<m3e-shape name="pixel-triangle"></m3e-shape>
<m3e-shape name="puffy"></m3e-shape>
<m3e-shape name="puffy-diamond"></m3e-shape>
<m3e-shape name="semicircle"></m3e-shape>
<m3e-shape name="slanted"></m3e-shape>
<m3e-shape name="soft-boom"></m3e-shape>
<m3e-shape name="soft-burst"></m3e-shape>
<br />
<m3e-shape name="square"></m3e-shape>
<m3e-shape name="circle"></m3e-shape>
<m3e-shape name="triangle"></m3e-shape>
```

#### Images and video

Nest images or videos inside a m3e-shape to clip them using the shape.

```html
<m3e-shape name="sunny">
  <img src="https://www.shutterstock.com/shutterstock/videos/1006393/thumb/1.jpg?ip=x480" />
</m3e-shape>
<m3e-shape name="sunny">
  <video
    autoplay
    loop
    poster="https://www.shutterstock.com/shutterstock/videos/1006393/thumb/1.jpg?ip=x480"
    preload="auto"
  >
    <source
      src="https://www.shutterstock.com/shutterstock/videos/1006393/preview/stock-footage-business-people-working-in-office.webm"
      type="video/webm"
    />
    <source
      src="https://www.shutterstock.com/shutterstock/videos/1006393/preview/stock-footage-business-people-working-in-office.mp4"
      type="video/mp4"
    />
  </video>
</m3e-shape>
```

#### Morphing

All shape paths are normalized to the same number of points allowing shapes to be morphed using CSS
        clip-path transitions.

### Accessibility

By default, shapes are not given an ARIA role, indicating that they are treated as neutral, non-semantic
        elements in the accessibility tree unless explicitly referenced or annotated.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/shape.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| name | name | `ShapeName | null` | `null` | The name of the shape. |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the clipped content of the shape. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-shape-size | `` | Default size of the shape. |
| --m3e-shape-container-color | `` | Container (background) color of the shape. |
| --m3e-shape-transition | `` | Transition used to morph between shapes. |



---

## Skeleton


The m3e-skeleton component provides a loading placeholder surface with flexible shape variants and
        motion-based animations that communicate loading state while preserving layout stability. It mimics the layout
        of content while it's still loading, ensuring a smooth user experience during data fetching or rendering delays.

```javascript
import "@m3e/web/skeleton";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Basic usage

Use the m3e-skeleton component to generate loading placeholders for any top-level slotted elements.
        The component creates an overlay shape for each node, matching its geometry while preserving the layout of the
        underlying content.

Use the loaded attribute to reveal loaded content.

```html
<m3e-skeleton>
  <m3e-card>
    <m3e-heading slot="header" variant="display" size="small">Card Header</m3e-heading>
    <div slot="content">Card Content</div>
    <div slot="actions">
      <m3e-button variant="filled">Action</m3e-button>
    </div>
    <div slot="footer">Card Footer</div>
  </m3e-card>
</m3e-skeleton>
```

#### Shape

Use the shape attribute to define the geometry applied to all top level slotted content. Each node
        receives a corresponding skeleton overlay that reflects the selected shape. The circular option
        produces a circle based on the element size. The rounded option applies the standard radius token
        used by most surfaces and controls. The square option renders with no radius for a sharp edge
        appearance. The auto option reads the actual border radius of the slotted element and mirrors it
        exactly, ensuring the skeleton aligns with cards, buttons, images, or any custom component without additional
        configuration.

```html
<m3e-skeleton shape="circular">
  <div style="width: 100px; height: 100px"></div>
</m3e-skeleton>
<br />
<m3e-skeleton shape="rounded">
  <div style="width: 100px; height: 100px"></div>
</m3e-skeleton>
<br />
<m3e-skeleton shape="square">
  <div style="width: 100px; height: 100px"></div>
</m3e-skeleton>
<br />
<m3e-skeleton shape="auto">
  <div style="width: 100px; height: 100px; border-radius: 16px"></div>
</m3e-skeleton>
```

#### Animation

Use the animation attribute to control how the skeleton communicates loading progress. When
        enabled, the component applies motion across all top level slotted content to indicate that data is being
        fetched. The wave option renders a smooth directional sweep that suggests ongoing work. The
        pulse option applies a rhythmic fade in and fade out effect that draws attention without strong
        directional movement.

```html
<m3e-skeleton shape="circular" animation="pulse">
  <div style="width: 100px; height: 100px"></div>
</m3e-skeleton>
<!-- Additional skeletons omitted for brevity -->
```

The none option disables motion and displays a static placeholder for environments that prefer
        reduced movement or for layouts that require a quiet loading state.

```html
<m3e-skeleton shape="circular" animation="none">
  <div style="width: 100px; height: 100px"></div>
</m3e-skeleton>
<!-- Additional skeletons omitted for brevity -->
```

### Accessibility

A skeleton's color uses the lowest perceptual contrast that remains reliably visible, keeping the placeholder
        subtle and non-intrusive.

Skeletons are purely visual placeholders and should not expose any semantic role or announce themselves to
        assistive technologies. The m3e-skeleton element remains neutral and should have no role, no
        aria-label, no aria-live, and no aria-busy. Loading state should be communicated by applying
        aria-busy="true" to a parenting container, ensuring screen readers understand that content is
        loading without being interrupted by decorative placeholders.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/skeleton.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/anchoring": "/node_modules/@m3e/web/dist/core-anchoring.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #anchoringCleanupMap |  | `` | `new Map<HTMLElement, () => void>()` |  |
| shape | shape | `SkeletonShape` | `"auto"` | The shape of the skeleton. |
| animation | animation | `SkeletonAnimation` | `"wave"` | The animation effect of the skeleton. |
| loaded | loaded | `boolean` | `false` | Whether the content of the skeleton has been loaded. |
| [_wasConnected] |  | `boolean` | `false` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the content to be mimicked by the skeleton. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-skeleton-color | `` | Base fill color for the skeleton surface. |
| --m3e-skeleton-tint-color | `` | Tint fill color for the skeleton surface. |
| --m3e-skeleton-tint-opacity | `` | Tint Opacity applied when the skeleton animation is not pulsating. |
| --m3e-skeleton-accent-color | `` | Accent color used in wave animation. |
| --m3e-skeleton-accent-opacity | `` | Opacity of the accent effect in animations. |
| --m3e-skeleton-rounded-shape | `` | Corner radius for the rounded skeleton shape. |
| --m3e-skeleton-circular-shape | `` | Corner radius for the circular skeleton shape. |
| --m3e-skeleton-square-shape | `` | Corner radius for the square skeleton shape. |
| --m3e-skeleton-shape | `` | Corner radius for the skeleton shape. |



---

## Slide Group


The m3e-slide-group component presents directional pagination controls for navigating overflowing
        content.

```javascript
import "@m3e/web/slide-group";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Basic usage

To use the m3e-slide-group, simply nest content inside it. When content overflows, directional
        pagination buttons will appear allowing the user to click to scroll its content.

```html
<m3e-slide-group>
  <div>Item 1</div>
  <!-- Additional items omitted for brevity -->
</m3e-slide-group>
```

#### Orientation

By default, scroll groups are oriented horizontally. Use the vertical attribute to create a
        vertically oriented scroll group.

```html
<m3e-slide-group vertical>
  <div>Item 1</div>
  <!-- Additional items omitted for brevity -->
</m3e-slide-group>
```

### Accessibility

Scroll groups are not given an ARIA role, indicating that they are treated as neutral, non-semantic elements in
        the accessibility tree unless explicitly referenced or annotated.

Pagination buttons are intentionally excluded from the tab order and strong focus indicators are not supported.
        This reduces focus noise and streamlines keyboard navigation.

Use the previous-page-label and next-page-label attributes to provide accessible
        labels to pagination buttons.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/slide-group.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js",
      "@m3e/web/icon-button": "/node_modules/@m3e/web/dist/icon-button.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #directionalitySubscription |  | `() => void | undefined` | `` |  |
| #resizeController |  | `` | `new ResizeController(this, { target: null, callback: () => this._updatePaging(), })` |  |
| _canPage |  | `boolean` | `false` |  |
| _canPageStart |  | `boolean` | `false` |  |
| _canPageEnd |  | `boolean` | `false` |  |
| disabled | disabled | `boolean` | `false` | Whether scroll buttons are disabled. |
| vertical | vertical | `boolean` | `false` | Whether content is oriented vertically. |
| threshold | threshold | `number` | `0` | A value, in pixels, indicating the scroll threshold at which to begin showing pagination controls. |
| previousPageLabel | previous-page-label | `string` | `"Previous page"` | The accessible label given to the button used to move to the previous page. |
| nextPageLabel | next-page-label | `string` | `"Next page"` | The accessible label given to the button used to move to the next page. |
| [_wasConnected] |  | `boolean` | `false` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the content to paginate. |
| next-icon | Renders the icon to present for the next button. |
| prev-icon | Renders the icon to present for the previous button. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-slide-group-button-icon-size | `` | Sets icon size for scroll buttons; overrides default small icon size. |
| --m3e-slide-group-button-size | `` | Defines scroll button size; used for width (horizontal) or height (vertical). |
| --m3e-slide-group-divider-top | `` | Adds top border to content container for visual separation. |
| --m3e-slide-group-divider-bottom | `` | Adds bottom border to content container for visual separation. |



---

## Slider


The m3e-slider component enables users to select a numeric value from a continuous or discrete
        range.

```javascript
import "@m3e/web/slider";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Basic usage

The m3e-slider allows for the selection of a value from a range similar to
        <input type="range">. They require a m3e-slider-thumb, which is responsible for
        rendering the interactive handle, managing pointer and keyboard input, and conveying current value semantics

```html
<m3e-slider>
  <m3e-slider-thumb></m3e-slider-thumb>
</m3e-slider>
```

#### Selecting a value

By default the minimum value of the slider is 0, the maximum value is 100, and the
        thumb moves in increments of 1. These values can be changed by setting the min,
        max, and step attributes respectively.

The thumb value is set to the minimum value unless otherwise specified using the value attribute of
        the m3e-slider-thumb. When changed through user interaction, a cancellable input event
        is emitted followed by a change event. To cancel value change, call
        preventDefault during input.

```html
<m3e-slider min="1" max="5" step="0.5">
  <m3e-slider-thumb value="1.5"></m3e-slider-thumb>
</m3e-slider>
```

#### Selecting a range

A m3e-slider can be converted into a range slider by specifying two thumbs.

```html
<m3e-slider>
  <m3e-slider-thumb value="20"></m3e-slider-thumb>
  <m3e-slider-thumb value="80"></m3e-slider-thumb>
</m3e-slider>
```

#### Negative value ranges

Negative value ranges are supported by setting the min attribute to a negative value.

```html
<m3e-slider min="-50">
  <m3e-slider-thumb value="-20"></m3e-slider-thumb>
</m3e-slider>
```

#### Sizes

There are five size variants which can be used to add or remove emphasis:
        extra-small (default), small, medium, large, and
        extra-large. Use the size attribute to control a slider's size.

```html
<m3e-slider size="extra-small">
  <m3e-slider-thumb value="20"></m3e-slider-thumb>
</m3e-slider>
<!-- Additional sizes omitted for brevity -->
```

#### Labels

Use the labelled attribute of a m3e-slider to control whether to show thumb labels. By
        default, the value of a thumb is used as the label text. You can control label formatting by setting the
        displayWith property to a function that returns a label given a value.

```html
<m3e-slider labelled>
  <m3e-slider-thumb value="20"></m3e-slider-thumb>
</m3e-slider>
```

#### Tick marks

By default, tick marks are not presented. Use the discrete attribute to show them. You must also
        specify a step larger than 1 for tick marks to show.

```html
<m3e-slider discrete step="10">
  <m3e-slider-thumb value="20"></m3e-slider-thumb>
</m3e-slider>
```

#### Disabling

Sliders can be disabled using the disabled attribute. If labelled, thumb labels are shown on hover.

```html
<m3e-slider labelled disabled>
  <m3e-slider-thumb value="20"></m3e-slider-thumb>
</m3e-slider>
```

While uncommon, individual thumbs can also be disabled while allowing another thumb to be enabled.

```html
<m3e-slider labelled>
  <m3e-slider-thumb value="20"></m3e-slider-thumb>
  <m3e-slider-thumb disabled value="80"></m3e-slider-thumb>
</m3e-slider>
```

### Accessibility

Sliders are not given an ARIA role, indicating that they are treated as neutral, non-semantic elements in the
        accessibility tree unless explicitly referenced or annotated.

Thumbs are given ARIA role="slider" indicating that each functions as an independent value selector
        within the range, conveying its current position via aria-valuemin, aria-valuemax, and
        aria-valuenow attributes.

When disabled, aria-disabled is used to convey to assistive technologies that a thumbs are present
        but intentionally non-interactive.

Always provide an accessible label via aria-label or aria-labelledby for each thumb.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/slider.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #directionalitySubscription |  | `() => void | undefined` | `` |  |
| _base |  | `HTMLElement | undefined` | `` |  |
| _ticks |  | `` | `new Array<{ value: number; active: boolean }>()` |  |
| #thumbs |  | `` | `new Array<M3eSliderThumbElement>()` |  |
| #activeThumb |  | `M3eSliderThumbElement | undefined` | `` |  |
| #cachedWidth |  | `number` | `0` |  |
| #cachedThumbWidth |  | `number` | `0` |  |
| #cachedLeft |  | `number` | `0` |  |
| size | size | `SliderSize` | `"extra-small"` | The size of the slider. |
| disabled | disabled | `boolean` | `false` | Whether the element is disabled. |
| discrete | discrete | `boolean` | `false` | Whether to show tick marks. |
| min | min | `number` | `0` | The minimum allowable value. |
| max | max | `number` | `100` | The maximum allowable value. |
| step | step | `number` | `1` | The value at which the thumb will snap. |
| labelled | labelled | `boolean` | `false` | Whether to show value labels when activated. |
| displayWith |  | `((value: number | null) => string) | null` | `null` | The function used to format display values. |
| thumbs |  | `readonly M3eSliderThumbElement[]` | `` | The thumbs used to select values. |
| isRange |  | `boolean` | `` | Whether the slider is a range slider. |
| thumb |  | `M3eSliderThumbElement | null` | `` | The thumb used to select a value. |
| lowerThumb |  | `M3eSliderThumbElement | null` | `` | The thumb used to select the lower value of a range slider. |
| upperThumb |  | `M3eSliderThumbElement | null` | `` | The thumb used to select the upper value of a range slider. |
| formAssociated |  | `` | `formAssociated` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the thumbs of the slider. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-slider-min-width | `` | Minimum inline size of the slider host. |
| --m3e-slider-small-height | `` | Height of the slider when size is small or extra-small. |
| --m3e-slider-medium-height | `` | Height of the slider when size is medium. |
| --m3e-slider-large-height | `` | Height of the slider when size is large. |
| --m3e-slider-extra-large-height | `` | Height of the slider when size is extra-large. |
| --m3e-slider-small-active-track-shape | `` | Corner shape of the active track for small sliders. |
| --m3e-slider-small-inactive-active-track-start-shape | `` | Corner shape of the inactive track start for small sliders. |
| --m3e-slider-small-inactive-track-end-shape | `` | Corner shape of the inactive track end for small sliders. |
| --m3e-slider-medium-active-track-shape | `` | Corner shape of the active track for medium sliders. |
| --m3e-slider-medium-inactive-active-track-start-shape | `` | Corner shape of the inactive track start for medium sliders. |
| --m3e-slider-medium-inactive-track-end-shape | `` | Corner shape of the inactive track end for medium sliders. |
| --m3e-slider-large-active-track-shape | `` | Corner shape of the active track for large sliders. |
| --m3e-slider-large-inactive-active-track-start-shape | `` | Corner shape of the inactive track start for large sliders. |
| --m3e-slider-large-inactive-track-end-shape | `` | Corner shape of the inactive track end for large sliders. |
| --m3e-slider-extra-large-active-track-shape | `` | Corner shape of the active track for extra-large sliders. |
| --m3e-slider-extra-large-inactive-active-track-start-shape | `` | Corner shape of the inactive track start for extra-large sliders. |
| --m3e-slider-extra-large-inactive-track-end-shape | `` | Corner shape of the inactive track end for extra-large sliders. |
| --m3e-slider-extra-small-track-height | `` | Height of the track for extra-small sliders. |
| --m3e-slider-small-track-height | `` | Height of the track for small sliders. |
| --m3e-slider-medium-track-height | `` | Height of the track for medium sliders. |
| --m3e-slider-large-track-height | `` | Height of the track for large sliders. |
| --m3e-slider-extra-large-track-height | `` | Height of the track for extra-large sliders. |
| --m3e-slider-tick-size | `` | Size of each tick mark. |
| --m3e-slider-tick-shape | `` | Corner shape of each tick mark. |
| --m3e-slider-inactive-track-color | `` | Background color of the inactive track when enabled. |
| --m3e-slider-disabled-inactive-track-color | `` | Base color of the inactive track when disabled. |
| --m3e-slider-disabled-inactive-track-opacity | `` | Opacity of the inactive track when disabled. |
| --m3e-slider-active-track-color | `` | Background color of the active track when enabled. |
| --m3e-slider-disabled-active-track-color | `` | Base color of the active track when disabled. |
| --m3e-slider-disabled-active-track-opacity | `` | Opacity of the active track when disabled. |
| --m3e-slider-tick-active-color | `` | Color of active ticks when enabled. |
| --m3e-slider-disabled-tick-active-color | `` | Color of active ticks when disabled. |
| --m3e-slider-tick-inactive-color | `` | Color of inactive ticks when enabled. |
| --m3e-slider-disabled-tick-inactive-color | `` | Color of inactive ticks when disabled. |



---

## Snackbar


The @m3e/web/snackbar module provides the M3eSnackbar global service on
        window (globalThis) used to present short updates about application processes at the
        bottom of the screen from anywhere in an application.

```javascript
import "@m3e/web/snackbar";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Snackbar service

Use the open method of the M3eSnackbar service to open a snackbar.

```html
M3eSnackbar.open("File deleted");
```

#### Actions

You can include a single action and callback when opening a snackbar message.

```html
M3eSnackbar.open("File deleted", "Undo", {
  actionCallback: () => {
    // Undo logic here
  },
});
```

#### Dismissal

A snackbar message can optionally include a dismiss button.

```html
M3eSnackbar.open("File deleted", true);
```

#### Options

When opening a snackbar message, you can pass a SnackbarOptions object that includes the following
        properties.

### Accessibility

Snackbar messages are given ARIA role="status" and aria-live="polite", indicating that
        they are polite live regions intended to be announced by assistive technologies without requiring focus.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/snackbar.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/button": "/node_modules/@m3e/web/dist/button.js",
      "@m3e/web/icon-button": "/node_modules/@m3e/web/dist/icon-button.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| __current |  | `M3eSnackbarElement | null` | `null` |  |
| #timeoutId |  | `number` | `-1` |  |
| #actionTaken |  | `boolean` | `false` |  |
| #beforeToggleHandler |  | `` | `` |  |
| current |  | `M3eSnackbarElement | null` | `` | The currently open snackbar. |
| duration | duration | `number` | `3000` | The length of time, in milliseconds, to wait before automatically dismissing the snackbar. |
| action | action | `string` | `""` | The label of the snackbar's action. |
| dismissible | dismissible | `boolean` | `false` | Whether a button is presented that can be used to close the snackbar. |
| closeLabel | close-label | `string` | `"Close"` | The accessible label given to the button used to dismiss the snackbar. |
| isActionTaken |  | `boolean` | `` | Whether the user clicked the action. |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the content of the snackbar. |
| close-icon | Renders the icon of the button used to close the snackbar. |

#### Events

| Name | Description |
| --- | --- |
| beforetoggle | Dispatched before the toggle state changes. |
| toggle | Dispatched after the toggle state has changed. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-snackbar-margin | `` | Vertical offset from the bottom of the viewport. |
| --m3e-snackbar-container-shape | `` | Border radius of the snackbar container. |
| --m3e-snackbar-container-color | `` | Background color of the snackbar. |
| --m3e-snackbar-padding | `` | Internal spacing of the snackbar container. |
| --m3e-snackbar-min-width | `` | Minimum width of the snackbar. |
| --m3e-snackbar-max-width | `` | Maximum width of the snackbar. |



---

## Split Button


The m3e-split-button component presents a primary action alongside a menu of related actions,
        uniting two buttons in a single expressive surface.

```javascript
import "@m3e/web/split-button";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Anatomy

The m3e-split-button exposes two action slots: leading-button for the primary intent,
        and trailing-button for invoking a menu of secondary options. The leading button executes the main
        action directly, while the trailing button reveals contextual alternatives via an attached menu.

The following example illustrates use of the m3e-button for the leading button,
        m3e-icon-button for the trailing button, and m3e-menu for presenting a menu of
        secondary options.

```html
<m3e-split-button>
  <m3e-button slot="leading-button">
    <m3e-icon slot="icon" name="edit"></m3e-icon>Edit
  </m3e-button>
  <m3e-icon-button slot="trailing-button">
    <m3e-icon name="keyboard_arrow_down"></m3e-icon>
    <m3e-menu-trigger for="menu"></m3e-menu-trigger>
  </m3e-icon-button>
</m3e-split-button>
<m3e-menu id="menu" position-x="before">
  <m3e-menu-item>Rename</m3e-menu-item>
  <m3e-menu-item>Copy</m3e-menu-item>
  <m3e-menu-item>Delete</m3e-menu-item>
</m3e-menu>
```

#### Variants

There are four split button appearance variants: filled (default), tonal,
        outlined, and elevated. Use the variant attribute to change the
        appearance.

```html
<m3e-split-button variant="filled">
  <m3e-button slot="leading-button">
    <m3e-icon slot="icon" name="edit"></m3e-icon>Edit
  </m3e-button>
  <m3e-icon-button slot="trailing-button">
    <m3e-icon name="keyboard_arrow_down"></m3e-icon>
    <m3e-menu-trigger for="menu"></m3e-menu-trigger>
  </m3e-icon-button>
</m3e-split-button>
<!-- Additional variants omitted for brevity -->
<!-- Menu omitted for brevity -->
```

#### Sizes

#### Sizes

There are five size variants which can be used to add or remove emphasis:
        extra-small, small (default), medium, large, and
        extra-large. Use the size attribute to control the split button's size.

```html
<m3e-split-button size="extra-small">
  <m3e-button slot="leading-button">
    <m3e-icon slot="icon" name="edit"></m3e-icon>Edit
  </m3e-button>
  <m3e-icon-button slot="trailing-button">
    <m3e-icon name="keyboard_arrow_down"></m3e-icon>
    <m3e-menu-trigger for="menu"></m3e-menu-trigger>
  </m3e-icon-button>
</m3e-split-button>
<!-- Additional sizes omitted for brevity -->
<!-- Menu omitted for brevity -->
```

### Accessibility

By default, split buttons are given the ARIA role group, indicating a set of related user interface
        elements that are grouped together.

Always provide an accessible label via aria-label or aria-labelledby for each split
        button.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/split-button.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/anchoring": "/node_modules/@m3e/web/dist/core-anchoring.js",
      "@m3e/web/button": "/node_modules/@m3e/web/button.js",
      "@m3e/web/icon-button": "/node_modules/@m3e/web/icon-button.js",
      "@m3e/web/button-group": "/node_modules/@m3e/web/button-group.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| _base |  | `HTMLElement | undefined` | `` |  |
| #leadingButton |  | `M3eButtonElement | undefined` | `` |  |
| #trailingButton |  | `M3eIconButtonElement | undefined` | `` |  |
| #trailingButtonHover |  | `boolean` | `false` |  |
| #pressedController |  | `` | `new PressedController(this, { target: null, capture: true, minPressedDuration: 150, isPressedKey: (key) => key === " ", callback: (pressed, _, target) => { switch (target) { case this.#leadingButton: this.#updateLeadingButtonShape(pressed); break; case this.#trailingButton: this.#updateTrailingButtonShape(pressed || this.#trailingButtonHover); break; } }, })` |  |
| #hoverController |  | `` | `new HoverController(this, { target: null, callback: (hovering, target) => { switch (target) { case this.#trailingButton: if (!this.#trailingButton?.disabled && !this.#trailingButton?.disabledInteractive) { this.#trailingButtonHover = hovering; this.#updateTrailingButtonShape(hovering); } break; } }, })` |  |
| variant | variant | `SplitButtonVariant` | `"filled"` | The appearance variant of the button. |
| size | size | `ButtonSize` | `"small"` | The size of the button. |

#### Slots

| Name | Description |
| --- | --- |
| leading-button | The leading button used to perform the primary action. |
| trailing-button | The trailing icon button used to open a menu of related actions. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-split-button-extra-small-trailing-button-unselected-leading-space | `` | Leading space for the trailing button (extra-small, unselected). |
| --m3e-split-button-extra-small-trailing-button-unselected-trailing-space | `` | Trailing space for the trailing button (extra-small, unselected). |
| --m3e-split-button-small-trailing-button-unselected-leading-space | `` | Leading space for the trailing button (small, unselected). |
| --m3e-split-button-small-trailing-button-unselected-trailing-space | `` | Trailing space for the trailing button (small, unselected). |
| --m3e-split-button-medium-trailing-button-unselected-leading-space | `` | Leading space for the trailing button (medium, unselected). |
| --m3e-split-button-medium-trailing-button-unselected-trailing-space | `` | Trailing space for the trailing button (medium, unselected). |
| --m3e-split-button-large-trailing-button-unselected-leading-space | `` | Leading space for the trailing button (large, unselected). |
| --m3e-split-button-large-trailing-button-unselected-trailing-space | `` | Trailing space for the trailing button (large, unselected). |
| --m3e-split-button-extra-large-trailing-button-unselected-leading-space | `` | Leading space for the trailing button (extra-large, unselected). |
| --m3e-split-button-extra-large-trailing-button-unselected-trailing-space | `` | Trailing space for the trailing button (extra-large, unselected). |
| --m3e-split-button-extra-small-trailing-button-selected-leading-space | `` | Leading space for the trailing button (extra-small, selected). |
| --m3e-split-button-extra-small-trailing-button-selected-trailing-space | `` | Trailing space for the trailing button (extra-small, selected). |
| --m3e-split-button-small-trailing-button-selected-leading-space | `` | Leading space for the trailing button (small, selected). |
| --m3e-split-button-small-trailing-button-selected-trailing-space | `` | Trailing space for the trailing button (small, selected). |
| --m3e-split-button-medium-trailing-button-selected-leading-space | `` | Leading space for the trailing button (medium, selected). |
| --m3e-split-button-medium-trailing-button-selected-trailing-space | `` | Trailing space for the trailing button (medium, selected). |
| --m3e-split-button-large-trailing-button-selected-leading-space | `` | Leading space for the trailing button (large, selected). |
| --m3e-split-button-large-trailing-button-selected-trailing-space | `` | Trailing space for the trailing button (large, selected). |
| --m3e-split-button-extra-large-trailing-button-selected-leading-space | `` | Leading space for the trailing button (extra-large, selected). |
| --m3e-split-button-extra-large-trailing-button-selected-trailing-space | `` | Trailing space for the trailing button (extra-large, selected). |
| --m3e-split-button-extra-small-inner-corner-size | `` | Inner corner size for the leading/trailing button (extra-small). |
| --m3e-split-button-small-inner-corner-size | `` | Inner corner size for the leading/trailing button (small). |
| --m3e-split-button-medium-inner-corner-size | `` | Inner corner size for the leading/trailing button (medium). |
| --m3e-split-button-large-inner-corner-size | `` | Inner corner size for the leading/trailing button (large). |
| --m3e-split-button-extra-large-inner-corner-size | `` | Inner corner size for the leading/trailing button (extra-large). |
| --m3e-split-button-extra-small-inner-corner-hover-size | `` | Inner corner size on hover (extra-small). |
| --m3e-split-button-small-inner-corner-hover-size | `` | Inner corner size on hover (small). |
| --m3e-split-button-medium-inner-corner-hover-size | `` | Inner corner size on hover (medium). |
| --m3e-split-button-large-inner-corner-hover-size | `` | Inner corner size on hover (large). |
| --m3e-split-button-extra-large-inner-corner-hover-size | `` | Inner corner size on hover (extra-large). |
| --m3e-split-button-extra-small-inner-corner-pressed-size | `` | Inner corner size on press (extra-small). |
| --m3e-split-button-small-inner-corner-pressed-size | `` | Inner corner size on press (small). |
| --m3e-split-button-medium-inner-corner-pressed-size | `` | Inner corner size on press (medium). |
| --m3e-split-button-large-inner-corner-pressed-size | `` | Inner corner size on press (large). |
| --m3e-split-button-extra-large-inner-corner-pressed-size | `` | Inner corner size on press (extra-large). |
| --m3e-split-button-extra-small-between-spacing | `` | Spacing between leading and trailing buttons (extra-small). |
| --m3e-split-button-small-between-spacing | `` | Spacing between leading and trailing buttons (small). |
| --m3e-split-button-medium-between-spacing | `` | Spacing between leading and trailing buttons (medium). |
| --m3e-split-button-large-between-spacing | `` | Spacing between leading and trailing buttons (large). |
| --m3e-split-button-extra-large-between-spacing | `` | Spacing between leading and trailing buttons (extra-large). |



---

## Split Pane


The m3e-split-pane component delivers a Material 3-inspired split view with a movable drag handle,
        enabling responsive layout composition and precise pane resizing. It supports keyboard interaction, adaptive
        orientation, and optional detent snapping for consistent, accessible content distribution.

```javascript
import "@m3e/web/split-pane";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Basic usage

The m3e-split-pane exposes two slots: start, which renders content on the logical
        start side of the layout, and end, which renders content on the logical end side. The
        value attribute controls the percentage of the available space occupied by the start pane, with the
        end pane automatically filling the remainder. By default, value is 50%. When a user interaction
        causes value to change, a cancellable input event is emitted, followed by a
        change event. This allows you to react to live resizing as well as commit final adjustments when
        the user finishes interacting with the drag handle.

```html
<m3e-split-pane value="50">
  <m3e-card slot="start"></m3e-card>
  <m3e-card slot="end"></m3e-card>
</m3e-split-pane>
```

#### Orientation

The m3e-split-pane supports three orientations: horizontal (default),
        vertical, and auto. Using auto, the orientation is responsive and
        determined by viewport size. Use the orientation attribute to change the orientation.

```html
<m3e-split-pane value="50" orientation="vertical">
  <m3e-card slot="start"></m3e-card>
  <m3e-card slot="end"></m3e-card>
</m3e-split-pane>
```

#### Min and max sizes

Use the min and max attributes to control the minimum and maximum percentage the start
        pane can occupy.

```html
<m3e-split-pane value="50" min="25" max="75">
  <m3e-card slot="start"></m3e-card>
  <m3e-card slot="end"></m3e-card>
</m3e-split-pane>
```

#### Step size

Use the step attribute to control how much the split pane's value changes with each
        keyboard resize action, such as pressing the arrow keys.

```html
<m3e-split-pane value="50" step="10">
  <m3e-card slot="start"></m3e-card>
  <m3e-card slot="end"></m3e-card>
</m3e-split-pane>
```

#### Detents

Use the detents attribute to define the positions a split pane can snap to during resizing. A split
        pane may have no detents, a single detent, or multiple detents. Detents influence how the pane resizes, how it
        responds to drag gestures, and how the drag handle behaves during keyboard interaction. When detents are
        present, the drag handle snaps to the nearest detent as the user moves it and step is ignored; when
        no detents are defined, the split pane resizes freely without snapping.

Double-clicking the drag handle, or pressing ENTER or SPACE when it is focused, will
        cycle to the next detent. Use the wrap-detents attribute to allow cycling to wrap from the last
        detent back to the first.

```html
<m3e-split-pane value="50" detents="0 25 50 75 100"  wrap-detents>
  <m3e-card slot="start"></m3e-card>
  <m3e-card slot="end"></m3e-card>
</m3e-split-pane>
```

#### Disabling

Use the disabled attribute to disable resizing. When disabled, the drag handle is hidden from
        interaction, pointer and keyboard input are ignored, and the split pane remains fixed at its current value.

```html
<m3e-split-pane value="50" disabled>
  <m3e-card slot="start"></m3e-card>
  <m3e-card slot="end"></m3e-card>
</m3e-split-pane>
```

#### Conditional rendering

You can conditionally render the start or end pane either by omitting content from the corresponding slot or by
        applying the hidden attribute to slotted elements. When all assigned elements in a slot are hidden,
        the split pane treats that side as empty and updates the layout so the visible pane fully occupies the available
        space without modifying the current value.

```html
<m3e-split-pane value="50">
  <m3e-card slot="start"></m3e-card>
  <m3e-card slot="end" hidden></m3e-card>
</m3e-split-pane>
```

#### Nested panes

Split panes can be nested to create complex layouts, allowing you to build multi-pane workspaces by combining
        multiple binary splits.

```html
<m3e-split-pane value="25" class="complex">
  <m3e-card slot="start"></m3e-card>
  <m3e-split-pane slot="end" value="50" orientation="vertical">
    <m3e-card slot="start"></m3e-card>
    <m3e-card slot="end"></m3e-card>
  </m3e-split-pane>
</m3e-split-pane>
```

#### Form Associated

This component participates in form submission as a
        form-associated custom element
        (FACE), contributing its state to the form data. The name attribute defines the key under which the
        component's value is submitted in a form. When not disabled, the current value is submitted.

The component honors the disabled state as a property-only control. When disabled
        at runtime, it does not sprout a disabled attribute into the DOM.

### Accessibility

Split panes use the ARIA role="separator", indicating that the drag handle is an interactive
        control used to adjust the relative size of two regions.

The drag handle uses aria-controls to reference the pane it resizes. The start pane is wrapped in
        an internal container element with a stable ID, and the drag handle's aria-controls attribute
        points to that container. This allows assistive technologies to understand which region is affected when the
        user adjusts the split pane.

The split pane supports a label attribute, which maps directly to the drag handle's
        aria-label. This allows you to provide a clear, descriptive name for screen reader users, such as
        “Resize panels” or “Adjust split view”.

The component exposes its orientation, current position, and size constraints through standard ARIA attributes
        so assistive technologies can accurately convey the layout to users. These attributes allow screen readers to
        announce how the split pane is arranged, how far the drag handle has been moved, and what the allowable range of
        movement is.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/split-pane.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js",
      "@m3e/web/core/layout": "/node_modules/@m3e/web/dist/core-layout.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| _orientation |  | `Exclude<SplitPaneOrientation, "auto"> | undefined` | `` |  |
| #breakpointUnobserve |  | `() => void | undefined` | `` |  |
| _base |  | `HTMLElement` | `` |  |
| _dragHandle |  | `HTMLElement` | `` |  |
| #dragState |  | `{ startPos: number; startValue: number; cachedSize: number; min: number; max: number } | undefined` | `` |  |
| #valueChanged |  | `boolean` | `false` |  |
| #snapAnimation |  | `Animation | undefined` | `` |  |
| #pressedController |  | `` | `new PressedController(this, { target: null, isPressedKey: (key) => key === " ", minPressedDuration: 150, callback: (pressed) => setCustomState(this, "-pressed", pressed && !this.disabled), })` |  |
| #startMutationController |  | `` | `new MutationController(this, { target: null, config: { attributeFilter: ["hidden"] }, callback: () => this.#updatePaneVisibility("start"), })` |  |
| #endMutationController |  | `` | `new MutationController(this, { target: null, config: { attributeFilter: ["hidden"] }, callback: () => this.#updatePaneVisibility("end"), })` |  |
| value | value | `number` | `50` | A fractional value, between 0 and 100, indicating the size of the start pane. |
| min | min | `number` | `0` | A fractional value, between 0 and 100, indicating the minimum size of the start pane. |
| max | max | `number` | `100` | A fractional value, between 0 and 100, indicating the maximum size of the start pane. |
| overshootLimit | overshoot-limit | `number` | `4` | A fractional value, between 0 and 100, indicating the maximum visual overshoot allowed when dragging past the minimum or maximum size. |
| step | step | `number` | `1` | A fractional value, between 0 and 100, indicating the increment by which to adjust the value when resized via keyboard. |
| detents | detents | `string[]` | `[]` | Detents (discrete sizes) the start pane can snap to. |
| wrapDetents | wrap-detents | `boolean` | `false` | Whether cycling through detents will wrap. |
| orientation | orientation | `SplitPaneOrientation` | `"horizontal"` | The orientation of the split. |
| label | label | `string` | `"Resize panes"` | The accessible label given to the movable drag handle. |
| valueFormatter | valueFormatter | `(
    value: number,
    orientation: Omit<SplitPaneOrientation, "auto">,
    dir: Direction,
  ) => string | undefined | undefined` | `` | A function used to generates human readable text for the accessible value (`aria-valuetext`) of the drag handle. |
| currentOrientation |  | `Exclude<SplitPaneOrientation, "auto">` | `` | The current orientation of the split. |
| [formValue] |  | `string | File | FormData | null` | `` |  |
| formAssociated |  | `boolean` | `true` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_defaultValue] |  | `unknown` | `` |  |
| [_defaultIndeterminate] |  | `boolean` | `false` |  |
| [_formDisabled] |  | `boolean` | `false` |  |
| form |  | `HTMLFormElement | null` | `` | The `HTMLFormElement` associated with this element. |
| labels |  | `NodeListOf<HTMLLabelElement>` | `` |  |
| name | name | `` | `` | The name that identifies the element when submitting the associated form. |
| disabled | disabled | `boolean` | `false` | Whether the element is disabled. |
| [_wasConnected] |  | `boolean` | `false` |  |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
| start | Renders content at the logical start side of the pane. |
| end | Renders content at the logical end side of the pane. |

#### Events

| Name | Description |
| --- | --- |
| change | Fired when the user finishes adjusting the drag handle. |
| input | Fired continuously while the user adjusts the drag handle. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-split-pane-drag-handle-hover-color | `` | Color used for the drag handle hover state. |
| --m3e-split-pane-drag-handle-hover-opacity | `` | Opacity used for the drag handle hover state. |
| --m3e-split-pane-drag-handle-focus-color | `` | Color used for the drag handle focus state. |
| --m3e-split-pane-drag-handle-focus-opacity | `` | Opacity used for the drag handle focus state. |
| --m3e-split-pane-drag-handle-color | `` | Background color of the drag handle when not pressed. |
| --m3e-split-pane-drag-handle-shape | `` | Corner shape of the drag handle when not pressed. |
| --m3e-split-pane-drag-handle-pressed-color | `` | Background color of the drag handle when pressed. |
| --m3e-split-pane-drag-handle-pressed-shape | `` | Corner shape of the drag handle when pressed. |
| --m3e-split-pane-drag-handle-container-width | `` | Width of the drag handle container. |
| --m3e-split-pane-drag-handle-width | `` | Thickness of the drag handle when not pressed. |
| --m3e-split-pane-drag-handle-height | `` | Length of the drag handle when not pressed. |
| --m3e-split-pane-drag-handle-pressed-width | `` | Thickness of the drag handle when pressed. |
| --m3e-split-pane-drag-handle-pressed-height | `` | Length of the drag handle when pressed. |



---

## Stepper


The m3e-stepper component provides a wizard-like workflow by dividing content into logical steps.

```javascript
import "@m3e/web/stepper";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Basic usage

Use m3e-stepper, m3e-step, and m3e-step-panel to construct a wizard-like
        workflow. Both m3e-step and m3e-step-panel must be direct children of
        m3e-stepper. To associate a step with its corresponding panel, set the for attribute
        on m3e-step to match the ID of the target m3e-step-panel.

To select a step, apply the selected attribute to a single m3e-step. When a step is
        activated, a cancellable input event is emitted followed by a change event. To cancel
        selection change, call preventDefault during input. Only one step may be selected at a
        time.

```html
<m3e-stepper>
  <m3e-step for="step1">Fill out your name</m3e-step>
  <m3e-step for="step2">Fill out your address</m3e-step>
  <m3e-step for="step3">Done</m3e-step>
  <m3e-step-panel id="step1">
    <form>
      <m3e-form-field>
        <label slot="label" for="name">Name</label>
        <input name="name" id="name" required />
      </m3e-form-field>
    </form>
    <div slot="actions">
      <m3e-button><m3e-stepper-next>Next</m3e-stepper-next></m3e-button>
    </div>
  </m3e-step-panel>
  <m3e-step-panel id="step2">
    <form>
      <m3e-form-field>
        <label slot="label" for="address">Address</label>
        <input name="address" id="address" required />
      </m3e-form-field>
    </form>
    <div slot="actions">
      <m3e-button><m3e-stepper-previous>Back</m3e-stepper-previous></m3e-button>
      <m3e-button><m3e-stepper-next>Next</m3e-stepper-next></m3e-button>
    </div>
  </m3e-step-panel>
  <m3e-step-panel id="step3">
    Done
    <div slot="actions">
      <m3e-button><m3e-stepper-previous>Back</m3e-stepper-previous></m3e-button>
      <m3e-button><m3e-stepper-reset>Reset</m3e-stepper-reset></m3e-button>
    </div>
  </m3e-step-panel>
</m3e-stepper>
```

#### Orientation

The m3e-stepper supports three orientations: horizontal (default),
        vertical, and auto. Using auto, the orientation is responsive and
        determined by viewport size. Use the orientation attribute to change a stepper's orientation.

```html
<m3e-stepper orientation="vertical">
  <!-- Content omitted for brevity -->
</m3e-stepper>
```

#### Header positions

When using a horizontal stepper, you can control where the stepper's content is positioned using the
        header-position attribute. By default, the header is placed above content, but you can
        change it to below to placed it under the content.

```html
<m3e-stepper header-position="below">
  <!-- Content omitted for brevity -->
</m3e-stepper>
```

#### Label positions

When using a horizontal stepper, you can control where the step's label is positioned using the
        label-position attribute. By default, labels are placed after a step's icon, but you
        can change it to below to placed it under the icon.

```html
<m3e-stepper label-position="below">
  <!-- Content omitted for brevity -->
</m3e-stepper>
```

#### Stepper buttons

Panels provide an actions slot for placing navigation controls. The
        m3e-stepper-previous, m3e-stepper-next, and m3e-stepper-reset components
        can be used to navigate steps. Using the m3e-stepper-reset will reset the stepper and any form
        data.

```html
<m3e-step-panel>
  <div slot="actions">
    <m3e-button><m3e-stepper-previous>Back</m3e-stepper-previous></m3e-button>
    <m3e-button><m3e-stepper-next>Next</m3e-stepper-next></m3e-button>
  </div>
</m3e-step-panel>
```

#### Linear stepper

The linear attribute can be set on m3e-stepper to create a linear stepper that
        requires the user to complete previous steps before proceeding to following steps.

Linear steppers require use of a form per step whose validity status determines whether a user can
        move to the next step.

A step is considered complete once the user transitions forward. Navigation back to an earlier step is allowed
        only when that step is explicitly designated as editable via the editable attribute.

```html
<m3e-stepper linear>
  <m3e-step for="step1" editable>Fill out your name</m3e-step>
  <m3e-step for="step2" editable>Fill out your address</m3e-step>
  <m3e-step for="step3">Done</m3e-step>
  <!-- Content omitted for brevity -->
</m3e-stepper>
```

#### Step types

Use the optional attribute on m3e-step to indicate that completion is not required.
        When navigating away from an optional step, its nested form is still validated; however, an invalid
        state will neither block progression nor visually mark the step header as invalid.

For linear steppers, use the editable attribute on m3e-step to allow a user to
        navigate back to a previously completed step.

You can use the completed and invalid attributes to programmatically control whether a
        step is completed or invalid.

#### Step icons

You can override icons using the icon, done-icon, edit-icon, and
        error-icon.

#### Hint and error text

You can use the hint and error slots of a m3e-step to specify hint text
        or, when invalid, an error message. By default, optional steps have hint text of (Optional).

### Accessibility

Steppers implement the
        ARIA Tabs design pattern and are
        composed of the tablist, tab, and tabpanel roles. The pattern includes
        support for keyboard navigation, focus management, and accessible relationships between steps and their
        associated panels.

The m3e-stepper component hosts an internal tablist. It contains each
        m3e-step, which is assigned the ARIA role="tab". Corresponding
        m3e-step-panel elements are given the ARIA role="tabpanel". Each step is linked to its
        associated panel using aria-controls, and the aria-selected attribute communicates the
        selected state of a step to assistive technologies. When a step is disabled,
        aria-disabled="true" communicates its inactive state.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/stepper.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/layout": "/node_modules/@m3e/web/dist/core-layout.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #breakpointUnobserve |  | `() => void | undefined` | `` |  |
| _orientation |  | `Exclude<StepperOrientation, "auto"> | undefined` | `` |  |
| _selectedIndex |  | `number | null` | `null` |  |
| headerPosition | header-position | `StepHeaderPosition` | `"above"` | The position of the step header, when oriented horizontally. |
| labelPosition | label-position | `StepLabelPosition` | `"end"` | The position of the step labels, when oriented horizontally. |
| linear | linear | `boolean` | `false` | Whether the validity of previous steps should be checked or not. |
| orientation | orientation | `StepperOrientation` | `"horizontal"` | The orientation of the stepper. |
| steps |  | `readonly M3eStepElement[]` | `` | The steps. |
| selectedStep |  | `M3eStepElement | null` | `` | The selected step. |
| selectedIndex |  | `number` | `` | The zero-based index of the selected step. |
| [_wasConnected] |  | `boolean` | `false` |  |
| formAssociated |  | `` | `formAssociated` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
| step | Renders a step. |
| panel | Renders a panel. |

#### Events

| Name | Description |
| --- | --- |
| change | Emitted when the selected step changes. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-step-divider-thickness | `` | Thickness of the divider line between steps. |
| --m3e-step-divider-color | `` | Color of the divider line between steps. |
| --m3e-step-divider-inset | `` | Inset offset for divider alignment within step layout. |



---

## Switch


The m3e-switch component is nn on/off control that can be toggled by clicking.

```javascript
import "@m3e/web/switch";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Basic usage

Use the m3e-switch component to create a switch (also known as a slide toggle). Use the
        checked attribute to indicate whether the switch is "on". When clicked, a cancellable
        input event is emitted followed by a change event. To cancel checked state changes,
        call preventDefault during input.

```html
<m3e-switch checked></m3e-switch>
```

#### Labels

Associate a label with a switch using the label element.

```html
<label><m3e-switch></m3e-switch> Switch 1</label>
<m3e-switch id="switch2"></m3e-switch>
<label for="switch2"> Switch 2</label>
```

#### Icons

You can control the icons to present using the icons attribute. Supports values include
        none (default), selected, and both.

```html
<m3e-switch icons="selected" checked></m3e-switch>
<m3e-switch icons="both"></m3e-switch>
```

#### Form Associated

This component participates in form submission as a
        form-associated custom element
        (FACE), contributing its state to the form data. The name attribute defines the key under which the
        component's value is submitted in a form. When checked and not disabled, value (defaults to
        "on") is submitted.

The component honors the disabled state as a property-only control. When disabled
        at runtime, it does not sprout a disabled attribute into the DOM.

#### Disabling

Use the disabled attribute to disable a switch. Associated labels are automatically styled to show
        disabled.

```html
<label><m3e-switch disabled></m3e-switch>Disabled Switch 1</label>
<m3e-switch id="chk3" disabled></m3e-switch>
<label for="chk3">Disabled Switch 2</label>
```

### Accessibility

Switches are given the ARIA role="switch" aligning with their semantic purpose as binary state
        toggles. This role communicates to assistive technologies that the component represents a two-state control,
        similar to a checkbox but with a distinct interaction model.

The component manages and reflects its state via the aria-checked attribute, where
        aria-checked="true" indicates the switch is checked (on), and
        aria-checked="false" indicates it is unchecked (off).

When disabled using the disabled attribute, aria-disabled="true" is used to convey to
        assistive technologies that the switch is disabled. When disabled at runtime, it does not sprout a
        disabled attribute into the DOM.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/switch.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| _track |  | `HTMLElement | undefined` | `` |  |
| _focusRing |  | `M3eFocusRingElement | undefined` | `` |  |
| _stateLayer |  | `M3eStateLayerElement | undefined` | `` |  |
| #clickHandler |  | `` | `` |  |
| #hoverController |  | `` | `new HoverController(this, { target: null, callback: (hovering) => { if (this.disabled) return; if (hovering) { this._stateLayer?.show("hover"); } else { this._stateLayer?.hide("hover"); } }, })` |  |
| #pressedController |  | `` | `new PressedController(this, { target: null, callback: (pressed) => this._track?.classList.toggle("pressed", pressed && !this.disabled), })` |  |
| icons | icons | `SwitchIcons` | `"none"` | The icons to present. |
| value | value | `string` | `"on"` | A string representing the value of the switch. |
| [formValue] |  | `string | File | FormData | null` | `` |  |
| formAssociated |  | `boolean` | `true` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_eventHandler] |  | `` | `` |  |
| labels |  | `NodeListOf<HTMLLabelElement>` | `` | The label elements that the element is associated with. |
| dirty |  | `boolean` | `` | Whether the user has modified the value of the element. |
| pristine |  | `boolean` | `` | Whether the user has not modified the value of the element. |
| touched |  | `boolean` | `` | Whether the user has interacted when the element. |
| untouched |  | `boolean` | `` | Whether the user has not interacted when the element. |
| [_validityMessage] |  | `string | undefined` | `` |  |
| willValidate |  | `boolean` | `` | Whether the element is a submittable element that is a candidate for constraint validation. |
| validity |  | `ValidityState` | `` | The validity state of the element. |
| validationMessage |  | `string` | `` | The error message that would be displayed if the user submits the form, or an empty string if no error message. |
| checked | checked | `boolean` | `false` | Whether the element is checked. |
| [_defaultValue] |  | `unknown` | `` |  |
| [_defaultIndeterminate] |  | `boolean` | `false` |  |
| [_formDisabled] |  | `boolean` | `false` |  |
| form |  | `HTMLFormElement | null` | `` | The `HTMLFormElement` associated with this element. |
| name | name | `` | `` | The name that identifies the element when submitting the associated form. |
| disabled | disabled | `boolean` | `false` | Whether the element is disabled. |
| #keyPressed |  | `boolean` | `false` |  |
| #keyDownHandler |  | `` | `` |  |
| #keyUpHandler |  | `` | `` |  |
| #focusOutHandler |  | `` | `` |  |
| [_tabindex] |  | `number` | `0` |  |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Events

| Name | Description |
| --- | --- |
| input | Emitted when the checked state changes. |
| change | Emitted when the checked state changes. |
| click | Emitted when the element is clicked. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-switch-selected-icon-color | `` | Color of the icon when the switch is selected. |
| --m3e-switch-selected-icon-size | `` | Size of the icon in the selected state. |
| --m3e-switch-unselected-icon-color | `` | Color of the icon when the switch is unselected. |
| --m3e-switch-unselected-icon-size | `` | Size of the icon in the unselected state. |
| --m3e-switch-track-height | `` | Height of the switch track. |
| --m3e-switch-track-width | `` | Width of the switch track. |
| --m3e-switch-track-outline-color | `` | Color of the track's outline. |
| --m3e-switch-track-outline-width | `` | Thickness of the track's outline. |
| --m3e-switch-track-shape | `` | Corner shape of the track. |
| --m3e-switch-selected-track-color | `` | Track color when selected. |
| --m3e-switch-unselected-track-color | `` | Track color when unselected. |
| --m3e-switch-unselected-handle-height | `` | Height of the handle when unselected. |
| --m3e-switch-unselected-handle-width | `` | Width of the handle when unselected. |
| --m3e-switch-with-icon-handle-height | `` | Height of the handle when icons are present. |
| --m3e-switch-with-icon-handle-width | `` | Width of the handle when icons are present. |
| --m3e-switch-selected-handle-height | `` | Height of the handle when selected. |
| --m3e-switch-selected-handle-width | `` | Width of the handle when selected. |
| --m3e-switch-pressed-handle-height | `` | Height of the handle during press. |
| --m3e-switch-pressed-handle-width | `` | Width of the handle during press. |
| --m3e-switch-handle-shape | `` | Corner shape of the handle. |
| --m3e-switch-selected-handle-color | `` | Handle color when selected. |
| --m3e-switch-unselected-handle-color | `` | Handle color when unselected. |
| --m3e-switch-state-layer-size | `` | Diameter of the state layer overlay. |
| --m3e-switch-state-layer-shape | `` | Corner shape of the state layer. |
| --m3e-switch-disabled-selected-icon-color | `` | Icon color when selected and disabled. |
| --m3e-switch-disabled-selected-icon-opacity | `` | Icon opacity when selected and disabled. |
| --m3e-switch-disabled-unselected-icon-color | `` | Icon color when unselected and disabled. |
| --m3e-switch-disabled-unselected-icon-opacity | `` | Icon opacity when unselected and disabled. |
| --m3e-switch-disabled-track-opacity | `` | Track opacity when disabled. |
| --m3e-switch-disabled-selected-track-color | `` | Track color when selected and disabled. |
| --m3e-switch-disabled-unselected-track-color | `` | Track color when unselected and disabled. |
| --m3e-switch-disabled-unselected-track-outline-color | `` | Outline color when unselected and disabled. |
| --m3e-switch-disabled-unselected-handle-opacity | `` | Handle opacity when unselected and disabled. |
| --m3e-switch-disabled-selected-handle-opacity | `` | Handle opacity when selected and disabled. |
| --m3e-switch-disabled-selected-handle-color | `` | Handle color when selected and disabled. |
| --m3e-switch-disabled-unselected-handle-color | `` | Handle color when unselected and disabled. |
| --m3e-switch-selected-hover-icon-color | `` | Icon color when selected and hovered. |
| --m3e-switch-unselected-hover-icon-color | `` | Icon color when unselected and hovered. |
| --m3e-switch-selected-hover-track-color | `` | Track color when selected and hovered. |
| --m3e-switch-selected-hover-state-layer-color | `` | State layer color when selected and hovered. |
| --m3e-switch-selected-hover-state-layer-opacity | `` | State layer opacity when selected and hovered. |
| --m3e-switch-unselected-hover-track-color | `` | Track color when unselected and hovered. |
| --m3e-switch-unselected-hover-track-outline-color | `` | Outline color when unselected and hovered. |
| --m3e-switch-unselected-hover-state-layer-color | `` | State layer color when unselected and hovered. |
| --m3e-switch-unselected-hover-state-layer-opacity | `` | State layer opacity when unselected and hovered. |
| --m3e-switch-selected-hover-handle-color | `` | Handle color when selected and hovered. |
| --m3e-switch-unselected-hover-handle-color | `` | Handle color when unselected and hovered. |
| --m3e-switch-selected-focus-icon-color | `` | Icon color when selected and focused. |
| --m3e-switch-unselected-focus-icon-color | `` | Icon color when unselected and focused. |
| --m3e-switch-selected-focus-track-color | `` | Track color when selected and focused. |
| --m3e-switch-selected-focus-state-layer-color | `` | State layer color when selected and focused. |
| --m3e-switch-selected-focus-state-layer-opacity | `` | State layer opacity when selected and focused. |
| --m3e-switch-unselected-focus-track-color | `` | Track color when unselected and focused. |
| --m3e-switch-unselected-focus-track-outline-color | `` | Outline color when unselected and focused. |
| --m3e-switch-unselected-focus-state-layer-color | `` | State layer color when unselected and focused. |
| --m3e-switch-unselected-focus-state-layer-opacity | `` | State layer opacity when unselected and focused. |
| --m3e-switch-selected-focus-handle-color | `` | Handle color when selected and focused. |
| --m3e-switch-unselected-focus-handle-color | `` | Handle color when unselected and focused. |
| --m3e-switch-selected-pressed-icon-color | `` | Icon color when selected and pressed. |
| --m3e-switch-unselected-pressed-icon-color | `` | Icon color when unselected and pressed. |
| --m3e-switch-selected-pressed-track-color | `` | Track color when selected and pressed. |
| --m3e-switch-selected-pressed-state-layer-color | `` | State layer color when selected and pressed. |
| --m3e-switch-selected-pressed-state-layer-opacity | `` | State layer opacity when selected and pressed. |
| --m3e-switch-unselected-pressed-track-color | `` | Track color when unselected and pressed. |
| --m3e-switch-unselected-pressed-track-outline-color | `` | Outline color when unselected and pressed. |
| --m3e-switch-unselected-pressed-state-layer-color | `` | State layer color when unselected and pressed. |
| --m3e-switch-unselected-pressed-state-layer-opacity | `` | State layer opacity when unselected and pressed. |
| --m3e-switch-selected-pressed-handle-color | `` | Handle color when selected and pressed. |
| --m3e-switch-unselected-pressed-handle-color | `` | Handle color when unselected and pressed. |



---

## Tabs


The m3e-tabs component provides a structured navigation surface for organizing content into
        distinct views, where only one view is visible at a time.

```javascript
import "@m3e/web/tabs";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Basic usage

Use m3e-tabs, m3e-tab, and m3e-tab-panel to construct tabbed views. Both
        m3e-tab and m3e-tab-panel must be direct children of m3e-tabs. To
        associate a tab with its corresponding panel, set the for attribute on m3e-tab to
        match the ID of the target m3e-tab-panel.

To select a tab, apply the selected attribute to a single m3e-tab. When a tab is
        activated, a cancellable input event is emitted followed by a change event. To cancel
        selection change, call preventDefault during input.Only one tab may be selected at a
        time.

A tab's label is specified by its content. You can use the icon slot to render an icon before a
        tab's label.

```html
<m3e-tabs>
  <m3e-tab selected for="videos">
    <m3e-icon slot="icon" name="videocam"></m3e-icon>Video
  </m3e-tab>
  <m3e-tab for="photos">
    <m3e-icon slot="icon" name="photo"></m3e-icon>Photos
  </m3e-tab>
  <m3e-tab for="audio">
    <m3e-icon slot="icon" name="music_note"></m3e-icon>Audio
  </m3e-tab>
  <m3e-tab-panel id="videos">Videos</m3e-tab-panel>
  <m3e-tab-panel id="photos">Photos</m3e-tab-panel>
  <m3e-tab-panel id="audio">Audio</m3e-tab-panel>
</m3e-tabs>
```

#### Variants

Tabs come in the appearance variants: primary and secondary (default). Use the
        variant attribute of m3e-tabs to change the appearance.

```html
<m3e-tabs variant="primary">
  <!-- Content omitted for brevity -->
</m3e-tabs>
```

#### Stretching

Use the stretch attribute to stretch tabs to fill the header.

```html
<m3e-tabs stretch>
  <!-- Content omitted for brevity -->
</m3e-tabs>
```

#### Header positions

A tab's header can be positioned before (default) or after panels. Use the
        header-position attribute to change the header position.

```html
<m3e-tabs header-position="after">
  <!-- Content omitted for brevity -->
</m3e-tabs>
```

#### Disabling

Use the disabled attribute to disable individual tabs.

```html
<m3e-tabs>
  <m3e-tab selected for="videos">
    <m3e-icon slot="icon" name="videocam"></m3e-icon>Video
  </m3e-tab>
  <m3e-tab disabled for="photos">
    <m3e-icon slot="icon" name="photo"></m3e-icon>Photos
  </m3e-tab>
  <!-- Additional content omitted for brevity -->
</m3e-tabs>
```

#### Pagination

By default, directional pagination controls appear when the number of tabs exceeds the available horizontal
        space. You can disable this using the disable-pagination attribute.

The following example demonstrates pagination behavior when tabs overflow. To observe it in action, reduce your
        screen width until directional controls appear.

### Accessibility

Tabs implement the
        ARIA Tabs design pattern and are
        composed of the tablist, tab, and tabpanel roles. The pattern includes
        support for keyboard navigation, focus management, and accessible relationships between tabs and their
        associated panels.

The m3e-tabs component hosts an internal tablist nested within the pagination
        controls. It contains each m3e-tab, which is assigned the ARIA role="tab".
        Corresponding m3e-tab-panel elements are given the ARIA role="tabpanel". Each tab is
        linked to its associated panel using aria-controls, and the aria-selected attribute
        communicates the selected state of a tab to assistive technologies. When a tab is disabled,
        aria-disabled="true" communicates its inactive state.

Pagination buttons are intentionally excluded from the tab order and strong focus indicators are not supported.
        This reduces focus noise and streamlines keyboard navigation.

Use the previous-page-label and next-page-label attributes to provide accessible
        labels to pagination buttons.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/tabs.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js",
      "@m3e/web/icon-button": "/node_modules/@m3e/web/icon-button.js",
      "@m3e/web/slide-group": "/node_modules/@m3e/web/slide-group.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #directionalitySubscription |  | `() => void | undefined` | `` |  |
| _tablist |  | `HTMLElement` | `` |  |
| _selectedIndex |  | `number | null` | `null` |  |
| disablePagination | disable-pagination | `boolean` | `false` | Whether scroll buttons are disabled. |
| headerPosition | header-position | `TabHeaderPosition` | `"before"` | The position of the tab headers. |
| variant | variant | `TabVariant` | `"secondary"` | The appearance variant of the tabs. |
| stretch | stretch | `boolean` | `false` | Whether tabs are stretched to fill the header. |
| previousPageLabel | previous-page-label | `string` | `"Previous page"` | The accessible label given to the button used to move to the previous page. |
| nextPageLabel | next-page-label | `string` | `"Next page"` | The accessible label given to the button used to move to the next page. |
| tabs |  | `readonly M3eTabElement[]` | `` | The tabs. |
| selectedTab |  | `M3eTabElement | null` | `` | The selected tab. |
| selectedIndex |  | `number` | `` | The zero-based index of the selected tab. |
| formAssociated |  | `` | `formAssociated` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the tabs. |
| panel | Renders the panels of the tabs. |
| next-icon | Renders the icon to present for the next button used to paginate. |
| prev-icon | Renders the icon to present for the previous button used to paginate. |

#### Events

| Name | Description |
| --- | --- |
| change | Emitted when the selected tab changes. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-tabs-paginator-button-icon-size | `` | Overrides the icon size for paginator buttons. |
| --m3e-tabs-active-indicator-color | `` | Color of the active tab indicator. |
| --m3e-tabs-primary-before-active-indicator-shape | `` | Border radius for active indicator when header is before and variant is primary. |
| --m3e-tabs-primary-after-active-indicator-shape | `` | Border radius for active indicator when header is after and variant is primary. |
| --m3e-tabs-primary-active-indicator-inset | `` | Inset for primary variant's active indicator. |
| --m3e-tabs-primary-active-indicator-thickness | `` | Thickness for primary variant's active indicator. |
| --m3e-tabs-secondary-active-indicator-thickness | `` | Thickness for secondary variant's active indicator. |



---

## Textarea Autosize


The m3e-textarea-autosize component automatically adjusts the height of a linked
        textarea to fit its content, preserving layout integrity and user experience. This non-visual
        element listens to input changes and applies dynamic resizing, constrained by optional row limits.

```javascript
import "@m3e/web/textarea-autosize";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Basic usage

Use the m3e-textarea-autosize component to make a textarea automatically resize to fit
        its content. Use the for attribute to specify the textarea to autosize. The following
        example illustrates use of the m3e-textarea-autosize alongside a m3e-form-field. See
        Form Field for more information.

```html
<m3e-form-field variant="filled">
  <label slot="label" for="field">Textarea Autosize</label>
  <textarea id="field">
    <!-- Content omitted for brevity -->
  </textarea>
</m3e-form-field>
<m3e-textarea-autosize for="field"></m3e-textarea-autosize>
```

#### Min and max rows

Use the min-rows and max-rows attributes to control the minimum and maximum number of
        rows for a textarea.

```html
<m3e-form-field variant="filled">
  <label slot="label" for="field">Textarea Autosize</label>
  <textarea id="field">
    <!-- Content omitted for brevity -->
  </textarea>
</m3e-form-field>
<m3e-textarea-autosize for="field" max-rows="5"></m3e-textarea-autosize>
```

#### Disabling

Use the disabled attribute to disable autosize.

```html
<m3e-textarea-autosize for="field" disabled></m3e-textarea-autosize>
```

### Accessibility

The component is given ARIA role="none" indicating the element is presentational and should be
        ignored by assistive technologies.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/textarea-autosize.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #initialHeight |  | `string | undefined` | `` |  |
| #cachedLineHeight |  | `number | undefined` | `` |  |
| #cachedPlaceholderHeight |  | `number | undefined` | `` |  |
| #previousMinRows |  | `number | undefined` | `` |  |
| #previousValue |  | `string | undefined` | `` |  |
| #hasFocus |  | `boolean` | `false` |  |
| #windowResizeHandler |  | `` | `` |  |
| #focusHandler |  | `` | `` |  |
| #inputHandler |  | `` | `` |  |
| maxRows | max-rows | `number` | `0` | The maximum amount of rows in the `textarea`. |
| minRows | min-rows | `number` | `0` | The minimum amount of rows in the `textarea`. |
| disabled | disabled | `boolean` | `false` | Whether auto-sizing is disabled. |
| [_control] |  | `WeakRef<HTMLElement> | undefined` | `` |  |
| [_firstUpdated] |  | `boolean` | `false` |  |
| htmlFor | for | `string | null` | `null` | The identifier of the interactive control to which this element is attached. |
| control |  | `` | `` | The interactive element to which this element is attached. |



---

## Theme


The m3e-theme component is a non-visual element used to apply dynamic color, expressive motion,
        density, and strong focus indicators to nested, theme-aware elements.

```javascript
import "@m3e/web/theme";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Color

Use the color attribute to specify a HEX color from which to derive color palettes. This will set
        CSS custom properties that reflect the standard Material Design 3 color palettes. For example,
        --md-sys-color-primary is set to the primary color.

```html
<m3e-theme color="#4285F4">
  <!-- Swatches omitted for brevity -->
</m3e-theme>
```

#### Schemes

Themes support three color schemes: light, dark, and auto (default). Use
        the scheme attribute to specify the color scheme.

When auto is used, the theme dynamically responds to system preferences by monitoring the media
        queries (prefers-color-scheme: light) and (prefers-color-scheme: dark), selecting the
        appropriate color scheme based on the user's environment.

```html
<m3e-theme color="#4285F4" scheme="dark">
  <!-- Swatches omitted for brevity -->
</m3e-theme>
```

#### Contrast

Themes support three contrast levels: standard (default), medium, and
        high. Use the contrast attribute to control how strongly tones are separated within
        the theme.

The following illustrates how colors are adjusted for high contrast.

```html
<m3e-theme color="#4285F4" contrast="high">
  <!-- Swatches omitted for brevity -->
</m3e-theme>
```

#### Density

Use the density attribute to control layout compactness across density-aware components within a
        theme. It adjusts spacing, padding, and sizing to achieve a more compact or more spacious visual rhythm.

When a theme is initialized with a density value, it sets the system token
        --md-sys-density-scale to reflect that value. This token is used by density-aware components to
        adjust their internal layout metrics.

The following example demonstrates how m3e-button responds to theme-level density adjustments. A
        medium-sized button is shown, which supports a minimum density of -2. Note that densities
        -3 and -2 produce identical layout behavior for this size, as values below the
        supported threshold are clamped to -2.

```html
<m3e-theme density="-3">
  <!-- Buttons omitted for brevity -->
</m3e-theme>
<!-- Additional densities omitted for brevity -->
```

#### Motion

Themes support two motion schemes: standard (default) and expressive. These schemes
        define how components animate across the system, using spring-based physics to guide spatial and effect
        transitions. Use the motion attribute to control the motion scheme.

The following example illustrates how the m3e-switch adapts to the motion scheme. Note the spring
        effect when clicking the expressive example.

```html
<m3e-theme motion="standard">
  <!-- Switch omitted for brevity -->
</m3e-theme>
<m3e-theme motion="expressive">
  <!-- Switch omitted for brevity -->
</m3e-theme>
```

### Accessibility

By default, themes are not given an ARIA role, indicating that they are treated as neutral, non-semantic
        elements in the accessibility tree unless explicitly referenced or annotated.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/theme.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #styleSheet |  | `` | `new CSSStyleSheet()` |  |
| #firstUpdated |  | `boolean` | `false` |  |
| #light |  | `MediaQueryList | undefined` | `` |  |
| #dark |  | `MediaQueryList | undefined` | `` |  |
| #forcedColor |  | `MediaQueryList | undefined` | `` |  |
| #colorSchemeChangeHandler |  | `` | `` |  |
| color | color | `string` | `"#6750A4"` | The hex color from which to derive dynamic color palettes. |
| scheme | scheme | `ColorScheme` | `"auto"` | The color scheme of the theme. |
| contrast | contrast | `ContrastLevel` | `"standard"` | The contrast level of the theme. |
| strongFocus | strong-focus | `boolean` | `false` | Whether to enable strong focus indicators. |
| density | density | `number` | `0` | The density scale (0, -1, -2). |
| motion | motion | `MotionScheme` | `"standard"` | The motion scheme. |
| isDark |  | `boolean` | `` | Whether a dark theme is applied. |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders content styled by the theme. |

#### Events

| Name | Description |
| --- | --- |
| change | Dispatched when the theme changes. |



---

## TOC


The m3e-toc component generates a hierarchical table of contents for in-page navigation.

```javascript
import "@m3e/web/toc";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Generating a TOC

The m3e-toc component automatically generates a table of contents by scanning heading elements
        (h1 through h6, and m3e-hading) within a specified container. It creates
        a navigable outline that reflects the document's structure, enabling users to quickly jump between sections.

To activate, set the for attribute to the ID of the container whose headings should be indexed. The
        generated TOC updates reactively as headings are added, removed, or reordered.

Headers having the m3e-toc-ignore attribute will be ignored by the TOC generator. This is typically
        used for page-level headings whose text is mirrored by the TOC's title.

```html
<div id="d1">
  <m3e-toc for="d1">
    <span slot="overline">Overline</span>
    <span slot="title">Title</span>
  </m3e-toc>
  <div>
    <h2 id="h1">Heading 1</h2>
    <h3 id="h1.1">Heading 1.1</h3>
    <h4 id="h1.1.1">Heading 1.1.1</h4>
    <h3 id="h2">Heading 1.2</h3>
    <h2 id="h2.1">Heading 2</h2>
  </div>
</div>
```

#### Heading

Use the overline and title slots to provide heading content for a TOC. The overline is
        limited to a single line and the title is limited to two lines. If content overflows, it will be truncated with
        an ellipsis.

```html
<m3e-toc for="d1">
    <span slot="overline">Overline</span>
    <span slot="title">Title</span>
  </m3e-toc>
```

#### Maximum depth

When generating a TOC, you can control the maximum depth of headers that appear in the TOC using the
        max-depth attribute. By default, the maximum depth is 2.

The heading depth is determined by the highest-level heading found within the container. For example, if no
        h1 is present but an h2 is, the depth starts at level 2.

### Accessibility

The m3e-toc component is marked with role="navigation" to signal its purpose as a
        navigational landmark.

To ensure assistive technologies announce it meaningfully, TOCs should labeled using both the overline and title
        via aria-labelledby. This dual-labeling approach preserves expressive hierarchy—where the overline
        provides contextual framing (e.g., “On this page”) and the title conveys specific content.

Individual items are organized within an unordered list and given ARIA role="link" to convey their
        interactive nature to assistive technologies. Each item also receives tabindex="-1" to make it
        programmatically focusable without being included in the default tab order.

The active item receives aria-current="true" to indicate its current state within the document
        context. This attribute helps assistive technologies convey that the linked section is currently in view,
        enhancing orientation and navigational clarity for screen reader users.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/toc.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| _toc |  | `Array<TocNode>` | `[]` |  |
| _activeIndicator |  | `HTMLElement` | `` |  |
| #ignoreScroll |  | `boolean` | `false` |  |
| #selectionManager |  | `` | `` |  |
| #intersectionController |  | `` | `new IntersectionController(this, { target: null, callback: (entries) => { if (!this.control || this.#ignoreScroll) return; const targetOffset = this.control.scrollTop; let closestElement: HTMLElement | null = null; let closestDistance = Number.POSITIVE_INFINITY; entries .filter((x) => x.isIntersecting) .map((x) => <HTMLElement>x.target) .forEach((item) => { const offsetTop = item.offsetTop; const distance = Math.abs(offsetTop - targetOffset); if (distance < closestDistance) { closestDistance = distance; closestElement = item; } }); if (closestElement) { const item = this.#selectionManager.items.find((x) => x.node?.element === closestElement); if (item) { this.#selectionManager.select(item); } } }, })` |  |
| #scrollController |  | `` | `new ScrollController(this, { target: null, callback: () => (this.#ignoreScroll = false), debounce: true, })` |  |
| #mutationController |  | `` | `new MutationController(this, { target: null, config: { childList: true, subtree: true, }, callback: () => this._updateToc(), })` |  |
| maxDepth | max-depth | `number` | `2` | The maximum depth of the table of contents. |
| [_control] |  | `WeakRef<HTMLElement> | undefined` | `` |  |
| [_firstUpdated] |  | `boolean` | `false` |  |
| htmlFor | for | `string | null` | `null` | The identifier of the interactive control to which this element is attached. |
| control |  | `` | `` | The interactive element to which this element is attached. |
| formAssociated |  | `` | `formAssociated` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders content between the header and items. |
| overline | Renders the overline of the table of contents. |
| title | Renders the title of the table of contents. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-toc-width | `` | Width of the table of contents. |
| --m3e-toc-item-shape | `` | Border radius of TOC items and active indicator. |
| --m3e-toc-active-indicator-color | `` | Border color of the active indicator. |
| --m3e-toc-active-indicator-animation-duration | `` | Animation duration for the active indicator. |
| --m3e-toc-item-padding | `` | Inline padding for TOC items and header. |
| --m3e-toc-header-space | `` | Block space below and between header elements. |
| --m3e-toc-overline-font-size | `` | Font size for the overline slot. |
| --m3e-toc-overline-font-weight | `` | Font weight for the overline slot. |
| --m3e-toc-overline-line-height | `` | Line height for the overline slot. |
| --m3e-toc-overline-tracking | `` | Letter spacing for the overline slot. |
| --m3e-toc-overline-color | `` | Text color for the overline slot. |
| --m3e-toc-title-font-size | `` | Font size for the title slot. |
| --m3e-toc-title-font-weight | `` | Font weight for the title slot. |
| --m3e-toc-title-line-height | `` | Line height for the title slot. |
| --m3e-toc-title-tracking | `` | Letter spacing for the title slot. |
| --m3e-toc-title-color | `` | Text color for the title slot. |



---

## Toolbar


The m3e-toolbar component presents contextual actions, navigation, and controls.

```javascript
import "@m3e/web/toolbar";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Variants

There are two toolbar appearance variants: standard (default) and vibrant. Use the
        variant attribute to change the appearance.

```html
<m3e-toolbar variant="standard">
  <m3e-icon-button>
    <m3e-icon name="arrow_back"></m3e-icon>
  </m3e-icon-button>
  <m3e-icon-button>
    <m3e-icon name="arrow_forward"></m3e-icon>
  </m3e-icon-button>
  <m3e-icon-button width="wide" variant="filled">
    <m3e-icon name="add"></m3e-icon>
  </m3e-icon-button>
  <m3e-icon-button>
    <m3e-icon name="picture_in_picture"></m3e-icon>
  </m3e-icon-button>
  <m3e-icon-button>
    <m3e-icon name="more_vert"></m3e-icon>
  </m3e-icon-button>
</m3e-toolbar>
<m3e-toolbar variant="vibrant">
  <!-- Content omitted for brevity -->
</m3e-toolbar>
```

#### Shapes

There are two shape variants: square (default) and rounded. Use the
        shape attribute to change the appearance.

```html
<m3e-toolbar variant="vibrant" shape="rounded">
  <!-- Content omitted for brevity -->
</m3e-toolbar>
```

#### Elevation

Use the elevated attribute to elevate a toolbar to a visually prominent surface, distinguishing it
        from the surrounding layout and signaling its importance or active context.

```html
<m3e-toolbar variant="vibrant" shape="rounded" elevated>
  <!-- Content omitted for brevity -->
</m3e-toolbar>
```

#### Orientation

By default, toolbar are oriented horizontally. Use the vertical attribute to orient the toolbar
        vertically, stacking its interactive elements from top to bottom rather than left to right. This is useful for
        side panels, compact layouts, or contexts where vertical alignment enhances clarity or accessibility.

```html
<m3e-toolbar variant="vibrant" shape="rounded" vertical>
  <!-- Content omitted for brevity -->
</m3e-toolbar>
```

### Accessibility

Toolbars are given ARIA role="toolbar" indicating that the element serves as a container for a
        group of interactive controls, typically buttons, that perform actions related to a common context. This role
        helps assistive technologies understand the grouping and purpose of the controls within, enhancing navigation
        and discoverability.

Vertically oriented toolbars are given aria-orientation="vertical" to explicitly communicate their
        layout direction to assistive technologies, enhancing navigation and spatial understanding for users relying on
        screen readers or keyboard interaction.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/toolbar.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #directionalitySubscription |  | `() => void | undefined` | `` |  |
| #focusKeyManager |  | `` | `` |  |
| variant | variant | `ToolbarVariant` | `"standard"` | The appearance variant of the toolbar. |
| shape | shape | `ToolbarShape` | `"square"` | The shape of the toolbar. |
| elevated | elevated | `boolean` | `false` | Whether the toolbar is elevated. |
| vertical | vertical | `boolean` | `false` | Whether the element is oriented vertically. |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the content of the toolbar. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-toolbar-size | `` | The size (height or width) of the toolbar. |
| --m3e-toolbar-spacing | `` | The gap between toolbar items. |
| --m3e-toolbar-rounded-shape | `` | Border radius for rounded shape. |
| --m3e-toolbar-rounded-padding | `` | Padding for rounded shape. |
| --m3e-toolbar-square-padding | `` | Padding for square shape. |
| --m3e-toolbar-standard-container-color | `` | Container color for the standard variant. |
| --m3e-toolbar-standard-color | `` | Foreground color for the standard variant. |
| --m3e-toolbar-vibrant-container-color | `` | Container color for the vibrant variant. |
| --m3e-toolbar-vibrant-color | `` | Foreground color for the vibrant variant. |



---

## Tooltip


The @m3e/web/tooltip module provides plain and rich tooltip components for delivering contextual
        guidance, from simple hover descriptions to multi-line, expressive content anchored to a control.

```javascript
import "@m3e/web/tooltip";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Plain tooltip

Use the m3e-tooltip component to define a plain tooltip, and apply the for attribute
        to associate it with a specific UI element.

```html
<m3e-icon-button id="button">
  <m3e-icon name="arrow_back"></m3e-icon>
</m3e-icon-button>
<m3e-tooltip for="button">Go Back</m3e-tooltip>
```

##### Positioning

By default, tooltips are positioned below the element. You can control a tooltip's position using the
        position attribute. Supported values include above, below (default),
        before, and after. The before and after positions are
        BIDI-aware, adapting to left-to-right and right-to-left text directions.

##### Delays

Use the show-delay and hide-delay attributes to control the amount of time, in
        milliseconds, to show or hide a tooltip. The following snippet illustrates the default delays.

```html
<m3e-icon-button id="button">
  <m3e-icon name="arrow_back"></m3e-icon>
</m3e-icon-button>
<m3e-tooltip for="button" show-delay="0" hide-delay="200">Go Back</m3e-tooltip>
```

##### Disabling

Use the disabled attribute to disable a tooltip from showing.

```html
<m3e-icon-button id="button">
  <m3e-icon name="arrow_back"></m3e-icon>
</m3e-icon-button>
<m3e-tooltip for="button" disabled>Go Back</m3e-tooltip>
```

##### Touch gestures

On touch devices, tooltips use a long-press gesture to show and hide. This can conflict with native browser
        gestures, such as text selection or drag interactions. To mitigate this, tooltips disables native gestures on
        the tooltip trigger by default. However, this behavior may not be desirable for certain elements like inputs or
        draggable components.

Use the touch-gestures attribute to specify how touch interactions are handled:

#### Rich tooltip

Use the m3e-rich-tooltip component to define a rich tooltip, and apply the
        for attribute to associate it with a specific UI element. The subhead slot specifies
        the subhead content and the default slot specifies supplementary text.

```html
<m3e-icon-button id="button">
  <m3e-icon name="settings"></m3e-icon>
</m3e-icon-button>
<m3e-rich-tooltip for="button">
  <span slot="subhead">New settings available</span>
  Now you can adjust the uploaded image quality, and upgrade your available storage space.
</m3e-rich-tooltip>
```

##### Actions

Including interactive content in a rich tooltip promotes it to dialog-like behavior. The surface becomes
        dismissible and keyboard-navigable, and must be opened through an explicit user action on the trigger.

You can include actions in a rich tooltip using the actions slot. In addition, use the
        m3e-rich-tooltip-action component, nested in a clickable element, to dismiss the tooltip. By
        default, focus is returned to the trigger. Use the disable-restore-focus attribute of a
        m3e-rich-tooltip-action to disable this behavior.

```html
<m3e-icon-button id="button">
  <m3e-icon name="settings"></m3e-icon>
</m3e-icon-button>
<m3e-rich-tooltip for="button">
  <span slot="subhead">New settings available</span>
  Now you can adjust the uploaded image quality, and upgrade your available storage space.
  <div slot="actions">
    <m3e-button>
      <m3e-rich-tooltip-action>Learn more</m3e-rich-tooltip-action>
    </m3e-button>
  </div>
</m3e-rich-tooltip>
```

##### Positioning

By default, rich tooltips are positioned below and after the element. You can control a tooltip's position using
        the
        position attribute. Supported values include above-before,
        above-after,below-before, below-after (default), before,
        after, above and below. Positions are BIDI-aware, adapting to
        left-to-right and right-to-left text directions.

### Accessibility

Plain and non-interactive tooltips add an aria-describedby description that provides a reference to
        a visually hidden element containing the tooltip's message. This allows screen readers to announce the tooltip's
        contents when the user focuses on the tooltip's trigger. The element referenced by
        aria-describedby is not the tooltip itself, but an invisible copy of its content that remains
        present in the DOM.

Interactive rich tooltips add aria-haspopup="dialog" to their trigger to correctly expose a
        dialog-like popup to assistive technologies. In addition, the tooltip's internal popover is given ARIA
        role="dialog" and is automatically labelled by tooltip's subhead.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/tooltip.js"></script>
```

In addition, you must use an
        import map
        to include dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "lit-html/directives/class-map.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/class-map.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/anchoring": "/node_modules/@m3e/web/dist/core-anchoring.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js",
      "@m3e/web/core/platform": "/node_modules/@m3e/web/dist/core-platform.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| #message |  | `string | null | undefined` | `` |  |
| position | position | `TooltipPosition` | `"below"` | The position of the tooltip. |
| _anchorPosition |  | `AnchorPosition` | `` |  |
| [_control] |  | `WeakRef<HTMLElement> | undefined` | `` |  |
| [_firstUpdated] |  | `boolean` | `false` |  |
| htmlFor | for | `string | null` | `null` | The identifier of the interactive control to which this element is attached. |
| control |  | `` | `` | The interactive element to which this element is attached. |
| [_wasConnected] |  | `boolean` | `false` |  |
| formAssociated |  | `` | `formAssociated` | Indicates that this custom element participates in form submission, validation, and form state restoration. |
| [_internals] |  | `ElementInternals | undefined` | `` |  |
| [_customState] |  | `` | `new Set<string>()` |  |
| __openTooltips |  | `` | `new Array<TooltipElementBase>()` |  |
| #for |  | `HTMLElement | null` | `null` |  |
| #anchorCleanup |  | `() => void | undefined` | `` |  |
| #tooltipHovering |  | `boolean` | `false` |  |
| #controlClickHandler |  | `` | `` |  |
| #hoverController |  | `` | `new HoverController(this, { target: null, endDelay: TOOLTIP_HIDE_DELAY, callback: (hovering, target) => { if (this._isInteractive) return; if (hovering) { if (target === this._base) { this.#tooltipHovering = true; return; } this.show(); } else if (!this.#tooltipHovering || target === this._base) { this.#tooltipHovering = false; this.hide(); } }, })` |  |
| #longPressController |  | `` | `new LongPressController(this, { target: null, callback: (pressed) => { if (this._isInteractive) return; if (pressed) { this.show(); } else { this.hide(); } }, })` |  |
| disabled | disabled | `boolean` | `false` | Whether the element is disabled. |
| showDelay | show-delay | `number` | `0` | The amount of time, in milliseconds, before showing the tooltip. |
| hideDelay | hide-delay | `number` | `200` | The amount of time, in milliseconds, before hiding the tooltip. |
| touchGestures | touch-gestures | `TooltipTouchGestures` | `"auto"` | The mode in which to handle touch gestures. |
| isOpen |  | `boolean` | `` | Whether the tooltip is currently open. |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the content of the tooltip. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-tooltip-padding | `` | Internal spacing of the tooltip container. |
| --m3e-tooltip-min-width | `` | Minimum width of the tooltip. |
| --m3e-tooltip-max-width | `` | Maximum width of the tooltip. |
| --m3e-tooltip-min-height | `` | Minimum height of the tooltip container. |
| --m3e-tooltip-max-height | `` | Maximum height of the tooltip. |
| --m3e-tooltip-shape | `` | Border radius of the tooltip container. |
| --m3e-tooltip-container-color | `` | Background color of the tooltip. |
| --m3e-tooltip-supporting-text-color | `` | Text color of supporting text. |
| --m3e-tooltip-supporting-text-font-size | `` | Font size of supporting text. |
| --m3e-tooltip-supporting-text-font-weight | `` | Font weight of supporting text. |
| --m3e-tooltip-supporting-text-line-height | `` | Line height of supporting text. |
| --m3e-tooltip-supporting-text-tracking | `` | Letter spacing of supporting text. |



---

## Tree


The m3e-tree component presents hierarchical data in a structure that users can navigate, with
        nested levels that open and collapse as needed.

```javascript
import "@m3e/web/tree";
```

### Usage

This section outlines usage examples and configuration guidance for the components in this package.

#### Basic usage

A basic tree consists of an m3e-tree component containing one or more m3e-tree-item.
        Items can be nested to create deeper levels in the hierarchy. Each item supplies its text through the
        label slot. Use the open attribute to control whether an item with nested children is
        expanded.

```html
<m3e-tree>
  <m3e-tree-item open>
    <span slot="label">Getting Started</span>
    <m3e-tree-item>
      <span slot="label">Overview</span>
    </m3e-tree-item>
    <m3e-tree-item>
      <span slot="label">Installation</span>
    </m3e-tree-item>
  </m3e-tree-item>
  <!-- Additional items omitted for brevity -->
</m3e-tree>
```

#### Selection

Use the selected attribute to mark an item as selected. The change event fires when
        the user changes selection, and the selected property provides access to the currently selected
        item(s).

```html
<m3e-tree>
  <m3e-tree-item open>
    <span slot="label">Getting Started</span>
    <m3e-tree-item selected>
      <span slot="label">Overview</span>
    </m3e-tree-item>
    <m3e-tree-item>
      <span slot="label">Installation</span>
    </m3e-tree-item>
  </m3e-tree-item>
  <!-- Additional items omitted for brevity -->
</m3e-tree>
```

##### Multiple selection

Trees support both single-select and multi-select modes. Use the multi attribute of
        m3e-tree to allow multiple item to be selected simultaneously.

```html
<m3e-tree multi>
  <m3e-tree-item>
    <span slot="label">Fruits</span>
    <m3e-tree-item>
      <span slot="label">Apples</span>
    </m3e-tree-item>
    <m3e-tree-item>
      <span slot="label">Oranges</span>
    </m3e-tree-item>
    <m3e-tree-item>
      <span slot="label">Bananas</span>
    </m3e-tree-item>
  </m3e-tree-item>
<!-- Additional items omitted for brevity -->
</m3e-tree>
```

##### Cascade selection

Use the cascade attribute in conjunction with multi to enable cascade item selection.

```html
<m3e-tree multi cascade>
  <m3e-tree-item>
    <span slot="label">Fruits</span>
    <m3e-tree-item>
      <span slot="label">Apples</span>
    </m3e-tree-item>
    <m3e-tree-item>
      <span slot="label">Oranges</span>
    </m3e-tree-item>
    <m3e-tree-item>
      <span slot="label">Bananas</span>
    </m3e-tree-item>
  </m3e-tree-item>
<!-- Additional items omitted for brevity -->
</m3e-tree>
```

#### Icons

Use the icon and selected-icon slots to present an icon for an item.

```html
<m3e-tree>
  <m3e-tree-item open>
    <m3e-icon slot="icon" name="rocket_launch"></m3e-icon>
    <span slot="label">Getting Started</span>
    <m3e-tree-item>
      <m3e-icon slot="icon" name="near_me"></m3e-icon>
      <span slot="label">Overview</span>
    </m3e-tree-item>
    <m3e-tree-item>
      <m3e-icon slot="icon" name="package_2"></m3e-icon>
      <span slot="label">Installation</span>
    </m3e-tree-item>
  </m3e-tree-item>
</m3e-tree>
```

##### Toggle icons

Use the toggle-icon and open-toggle-icon to change the icons used to expand and
        collapse an item.

```html
<m3e-tree>
  <m3e-tree-item open>
    <m3e-icon slot="toggle-icon" name="add_box"></m3e-icon>
    <m3e-icon slot="open-toggle-icon" name="indeterminate_check_box"></m3e-icon>
    <span slot="label">Getting Started</span>
    <!-- Items omitted for brevity -->
  </m3e-tree-item>
</m3e-tree>
```

### Accessibility

Trees are given ARIA role="tree", and items are assigned role="treeitem", indicating a
        structured, hierarchical navigation model that supports keyboard interaction, semantic grouping, and accessible
        labeling.

Expandable items use aria-expanded to indicate visibility of nested content. When selected, the
        item's selection state is reflected using aria-selected for single-select trees and
        aria-checked for multi-select trees.

Focus is managed on the m3e-tree container using tabindex="0", and the currently
        active item is referenced via aria-activedescendant, which points to the ID of the focused
        m3e-tree-item. This enables roving focus without shifting DOM focus, ensuring accessible keyboard
        navigation and consistent screen reader feedback.

Icons are given aria-hidden="true" ensure they're treated as purely decorative and excluded from
        the accessibility tree.

Disabling an item sets aria-disabled="true" signaling to assistive technologies that the item is
        not interactive.

### Native module support

The @m3e/web package uses
        JavaScript Modules. To use it directly in a browser without a bundler, use a module script similar to the following.

```html
<script type="module" src="/node_modules/@m3e/web/dist/tree.js"></script>
```

In addition, you must use an
        import map
        to include additional dependencies.

```javascript
<script type="importmap">
  {
    "imports": {
      "tslib": "https://cdn.jsdelivr.net/npm/tslib@2.8.1/+esm",
      "lit": "https://cdn.jsdelivr.net/npm/lit@3.3.0/+esm",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3.3.0/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/+esm",
      "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directive.js",
      "lit-html/directives/if-defined.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.0/directives/if-defined.js",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/+esm",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2.0.4/",
      "@m3e/web/core": "/node_modules/@m3e/web/dist/core.js",
      "@m3e/web/core/a11y": "/node_modules/@m3e/web/dist/core-a11y.js",
      "@m3e/web/core/bidi": "/node_modules/@m3e/web/dist/core-bidi.js"
    }
  }
</script>
```

For production builds, use the minified files to ensure optimal load performance.

### API

The @m3e/web package includes a
        Custom Elements Manifest (custom-elements.json), which documents the properties,
        attributes, slots, events and CSS custom properties of each component.

You can explore the API below, or integrate the manifest into your own tooling.


### API Reference

#### Properties & Attributes

| Name | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| __nextId |  | `number` | `0` |  |
| #ignoreFocusVisible |  | `boolean` | `false` |  |
| #ignoreFocus |  | `boolean` | `false` |  |
| [selectionManager] |  | `` | `` |  |
| #keyDownHandler |  | `` | `` |  |
| #keyUpHandler |  | `` | `` |  |
| #pointerDownHandler |  | `` | `` |  |
| multi | multi | `boolean` | `false` | Whether multiple items can be selected. |
| cascade | cascade | `boolean` | `false` | Whether multiple item selection cascades to child items. |
| selected |  | `readonly M3eTreeItemElement[]` | `` | The selected items of the tree. |
| items |  | `readonly M3eTreeItemElement[]` | `` | All the items of the tree. |

#### Slots

| Name | Description |
| --- | --- |
|  | Renders the items of the tree. |

#### Events

| Name | Description |
| --- | --- |
| change | Emitted when the selected state changes. |

#### CSS Custom Properties

| Name | Default | Description |
| --- | --- | --- |
| --m3e-tree-scrollbar-width | `` | Width of the tree scrollbar. |
| --m3e-tree-scrollbar-color | `` | Color of the tree scrollbar. |



---

