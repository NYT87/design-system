export interface ApiRow { name: string; values: string; default?: string; description: string }
export interface ComponentDoc {
  id: string;
  name: string;
  group: 'Actions' | 'Forms' | 'Display' | 'Feedback' | 'Navigation' | 'Overlays' | 'Layout' | 'Theming';
  summary: string;
  /** What JavaScript the component needs. "none" means HTML and CSS only. */
  js: { import: string; size: string } | null;
  use: string[];
  avoid: string[];
  a11y: string[];
  /** Classes, attributes and events, grouped by element. */
  api: Record<string, ApiRow[]>;
  /** File name in ./examples, without the extension. */
  example: string;
}

const modifiers = (rows: ApiRow[]) => rows;

export const components: ComponentDoc[] = [
  {
    id: 'site-header', name: 'Site header', group: 'Layout', example: 'site-header',
    summary: 'The top bar of every public page: brand, primary navigation, and the controls that always stay visible. Collapses into a menu button on narrow screens.',
    js: { import: "import '@nyt87/ui/menu'", size: '0.45 KB' },
    use: ['Brand on the left, navigation next, one primary action on the right.', 'Mark the current page with aria-current="page".', 'Give a language link lang and hreflang so screen readers pronounce it correctly.', 'Repeat the links inside the panel: it is the menu shown on narrow screens.'],
    avoid: ['More than about six links: group them or move them to the footer.', 'A different header on each page of the same product.', 'Leaving the panel out: below 830px the links would disappear.'],
    a11y: ['The brand link needs an aria-label when its name is an image.', 'Navigation is a labelled <nav>; the menu is a disclosure button with aria-expanded and aria-controls.', 'Esc closes the menu and returns focus to the button; so do choosing a link and clicking outside.', 'Links and the menu button are at least 44px tall. Put a skip link ("ds-skip") first on the page.'],
    api: {
      'Elements and classes': [
        { name: 'header.ds-header', values: '+ ds-header--sticky', description: 'The bar. Sticky keeps it at the top while scrolling.' },
        { name: '.ds-container', values: '', description: 'Centres content at --max-width with the page gutter, kept clear of a notch in landscape.' },
        { name: 'a.ds-brand', values: 'with .ds-brand__mark, .ds-brand__name', description: 'Logo lockup. The mark is decorative.' },
        { name: 'nav.ds-header__nav', values: 'a.ds-header__link', description: 'Desktop navigation, hidden below 830px.' },
        { name: '.ds-header__actions', values: '', description: 'Always-visible controls on the right.' },
        { name: 'button.ds-header__menu', values: 'aria-controls, aria-expanded', description: 'Menu button, shown below 830px. Add data-label-open / data-label-close to translate its label.' },
        { name: 'nav.ds-header__panel', values: 'hidden', description: 'The mobile menu: the same links, opened by the button.' },
        { name: 'a.ds-skip', values: 'href="#main"', description: 'Skip link, visible only when focused.' },
      ],
    },
  },
  {
    id: 'site-footer', name: 'Site footer', group: 'Layout', example: 'site-footer',
    summary: 'The bottom of every public page: what the product is, where to go next, and who made it, with the shared "Made with love by nyt87" credit.',
    js: null,
    use: ['A tagline of one or two sentences, then link columns or one row of links.', 'Use ds-footer__note for disclaimers, affiliation and licence lines.', 'Keep the credit: it ties every product back to the studio.'],
    avoid: ['Repeating the whole header navigation.', 'Legal text in the tagline: use a note.'],
    a11y: ['Each column is a <nav> named by its heading, and the heading is a real <h2>.', 'External links open in a new tab with rel="noopener noreferrer".', 'The heart has role="img" and aria-label="love".'],
    api: {
      'Elements and classes': [
        { name: 'footer.ds-footer', values: '', description: 'The footer. Wrap its content in .ds-container.' },
        { name: '.ds-footer__top', values: '', description: 'Brand, tagline and link groups.' },
        { name: '.ds-footer__brand', values: '.ds-brand + p.ds-footer__tagline', description: 'The brand and one or two sentences.' },
        { name: 'nav.ds-footer__col', values: 'h2.ds-footer__heading + ul', description: 'A titled link group. Name it with aria-label.' },
        { name: '.ds-footer__links', values: 'nav.ds-footer__col', description: 'Holds the link columns. With it, the brand takes the left third and the columns share the other two thirds; below about 36rem they stack. The credit line below is centred, with no dividing line.' },
        { name: 'nav.ds-footer__row', values: 'a.ds-footer__link', description: 'A single row of links, instead of columns.' },
        { name: '.ds-footer__bottom', values: 'p.ds-footer__credit, p.ds-footer__note', description: 'Copyright, studio credit and notes. On its own (no .ds-footer__top) it is a one-part footer, with no second dividing line.' },
      ],
    },
  },
  {
    id: 'footer-bar', name: 'Footer bar', group: 'Layout', example: 'footer-bar',
    summary: 'A one-line footer: the product icon on the left, legal pages and the copyright on the right.',
    js: null,
    use: ['Small products whose main navigation is already in the header.', 'Legal links first, then "\u00a9 year Product from nyt87".', 'An icon-only brand link needs an aria-label, such as "magomap home".'],
    avoid: ['Page links: use the site footer with columns.'],
    a11y: ['The icon is aria-hidden; the brand link is named by its aria-label.', 'The legal links are a <nav> named "Legal".', 'External links open in a new tab with rel="noopener noreferrer".'],
    api: {
      'Elements and classes': [
        { name: 'footer.ds-footer', values: '', description: 'The footer. Wrap its content in .ds-container.' },
        { name: '.ds-footer__bar', values: 'a.ds-brand + nav.ds-footer__row', description: 'The single line: the brand icon on the left, the legal row on the right; they stack when narrow.' },
        { name: 'p.ds-footer__credit', values: '', description: 'The copyright, inside the legal row after the links.' },
      ],
    },
  },
  {
    id: 'hero', name: 'Hero', group: 'Layout', example: 'hero',
    summary: 'The top of a product site: an optional wide picture, the one-line promise, a lead paragraph and the main actions.',
    js: null,
    use: ['One per page, right after the header, holding the page\'s only h1.', 'One primary action and at most one secondary one.', 'Decorative art takes alt="" and its width and height, so the page does not jump while it loads.'],
    avoid: ['A lead longer than about three lines.', 'More than two buttons: the rest belong further down the page.'],
    a11y: ['The title is the page\'s h1.', 'Buttons are links (a.ds-btn) when they go to another page.'],
    api: {
      'Elements and classes': [
        { name: '.ds-hero', values: '', description: 'The block. Put it inside a .ds-container.' },
        { name: 'img.ds-hero__art', values: 'alt="", width, height', description: 'Optional wide picture, first in the block, with rounded corners.' },
        { name: 'h1.ds-hero__title', values: '', description: 'The promise, in the heading face, sized for the screen.' },
        { name: 'p.ds-hero__lead', values: '', description: 'One short paragraph, in the muted colour.' },
        { name: '.ds-hero__actions', values: 'a.ds-btn', description: 'The actions, wrapping on narrow screens.' },
      ],
    },
  },
  {
    id: 'feature-list', name: 'Feature list', group: 'Layout', example: 'feature-list',
    summary: 'What a product does, as short titled points in a grid that reflows from one to several columns. Shown in a page section.',
    js: null,
    use: ['Three to eight points, each a few words of title and one sentence.', 'Wrap each part of a landing page in section.ds-section with a ds-section__title.', 'Mark Korean (or any other language) text with lang so it gets the right font and pronunciation.'],
    avoid: ['An icon on some points and not others: give every point one, or none.', 'Paragraphs: link to a page instead.'],
    a11y: ['The list is a real <ul>, so screen readers announce how many points there are.', 'A section is named by its title through aria-labelledby; feature titles are the next heading level.'],
    api: {
      'Elements and classes': [
        { name: 'section.ds-section', values: 'aria-labelledby', description: 'A part of a page, with space above and a dividing line.' },
        { name: 'h2.ds-section__title', values: '', description: 'The section\'s heading.' },
        { name: 'ul.ds-features', values: '', description: 'The grid. Columns are at least 15rem wide.' },
        { name: 'span.ds-features__icon', values: 'aria-hidden="true", data-theme', description: 'Optional tile above the title, holding one svg or img in the accent. data-theme="dark" puts it on the dark surface in both modes.' },
        { name: 'h3.ds-features__title', values: '', description: 'A point\'s title.' },
        { name: 'p.ds-features__text', values: '', description: 'One sentence, in the muted colour.' },
      ],
    },
  },
  {
    id: 'steps', name: 'Steps', group: 'Display', example: 'steps',
    summary: 'A numbered how-to: each step has a short title and what to do. The numbers take the accent.',
    js: null,
    use: ['Things done in order, like getting started or installing.', 'Start each title with a verb.'],
    avoid: ['Steps that can be done in any order: use a feature list.', 'More than about six steps on one page.'],
    a11y: ['It is an <ol>, so the numbers are real and announced.', 'Pick the title level that follows the page\'s headings (h2 under the page\'s h1).'],
    api: {
      'Elements and classes': [
        { name: 'ol.ds-steps', values: '', description: 'The list.' },
        { name: '.ds-steps__title', values: 'h2 or h3', description: 'What the step is.' },
        { name: 'p.ds-steps__text', values: '', description: 'How to do it. Links take the link colour.' },
      ],
    },
  },
  {
    id: 'prose', name: 'Prose', group: 'Display', example: 'prose',
    summary: 'Long-form text, like a privacy page or terms: plain headings, paragraphs and lists, at a readable width.',
    js: null,
    use: ['Pages that are mostly text.', 'Plain elements inside: h1 to h3, p, ul, ol, a. No classes needed.'],
    avoid: ['Using it for app screens: they are built from components.'],
    a11y: ['Keep the heading order: one h1, then h2 for each part.', 'Links take the link colour and stay underlined.'],
    api: {
      'Elements and classes': [
        { name: '.ds-prose', values: 'h1 to h4, p, ul, ol, a, code, pre, table, blockquote, img, hr', description: 'The wrapper (fits rendered Markdown). Limits the line length to about 42em and spaces its children. Styles only its own plain children, so a component inside it (like ds-steps) keeps its look.' },
      ],
    },
  },
  {
    id: 'bottom-sheet', name: 'Bottom sheet', group: 'Overlays', example: 'bottom-sheet',
    summary: 'A dialog that rises from the bottom edge, for choices on a phone: pick a list, see what is nearby. It is a side sheet with one more class.',
    js: { import: "import '@nyt87/ui/modal'", size: '0.6 KB' },
    use: ['Short choices and actions on phones, where the thumb is.', 'A title in the head, and a close button.', 'On wide screens, use the side sheet or a modal for the same content.'],
    avoid: ['Long forms: open a page.', 'Stacking one sheet on another.'],
    a11y: ['It is a native <dialog> opened as a modal: focus moves in, the page behind is inert, and Esc closes it.', 'Name it with aria-labelledby pointing at its title.', 'The close button is 44px and named.'],
    api: {
      'Elements and classes': [
        { name: 'dialog.ds-modal.ds-sheet.ds-sheet--bottom', values: 'aria-labelledby', description: 'The sheet. Up to 85% of the screen tall; its content scrolls.' },
        { name: '.ds-sheet__head', values: '.ds-modal__title + close button', description: 'The title row.' },
        { name: '.ds-modal__body', values: '', description: 'The content.' },
        { name: 'data-ds-modal-open / data-ds-modal-close', values: 'dialog id', description: 'Open and close with @nyt87/ui/modal, or call showModal() and close() yourself.' },
      ],
    },
  },
  {
    id: 'toast', name: 'Toast', group: 'Feedback', example: 'toast',
    summary: 'A short message after something happened, with at most one or two actions, like Undo. It appears in a fixed region and goes away by itself.',
    js: null,
    use: ['Confirm what just happened in a few words: "Saved to Jeju cafés".', 'Offer Undo for actions that can be taken back.', 'Leave it up for at least 5 seconds, longer when it has an action, and keep it while it has focus or the pointer.'],
    avoid: ['Errors that need fixing: show them next to the cause, or in an alert.', 'More than two actions.'],
    a11y: ['The region has role="status" (or the toast itself), so screen readers announce it without moving focus.', 'An action must also be reachable another way, since the toast goes away.', 'Buttons are at least 44px tall on touch screens.'],
    api: {
      'Elements and classes': [
        { name: '.ds-toast-region', values: '+ ds-toast-region--top', description: 'Fixed, centred region at the bottom (or top) that holds the toasts. Give it role="status".' },
        { name: '.ds-toast', values: '+ ds-toast--ok | --danger', description: 'One message. The tone colours its icon only.' },
        { name: '.ds-toast__icon', values: 'svg.ds-icon', description: 'Optional icon.' },
        { name: 'p.ds-toast__text', values: '', description: 'The message.' },
        { name: 'button.ds-btn', values: '', description: 'An action such as Undo.' },
      ],
    },
  },
  {
    id: 'count', name: 'Count', group: 'Display', example: 'count',
    summary: 'A small number on an icon: items waiting for the person, unread comments.',
    js: null,
    use: ['Counts that ask for attention, shown from 1 (hide it at 0); cap it ("9+").'],
    avoid: ['Totals that need no action: write them in the text.'],
    a11y: ['The bubble is aria-hidden: put the number in the label of the tab or button it sits on.'],
    api: {
      'Count': modifiers([
        { name: 'span.ds-count', values: 'aria-hidden="true"', description: 'The bubble. Inside .ds-tabbar__icon or a ds-btn it sits on the top-right corner.' },
      ]),
    },
  },
  {
    id: 'disclosure', name: 'Disclosure', group: 'Display', example: 'disclosure',
    summary: 'A section that opens in place: recent activity, a technical detail most people never need.',
    js: null,
    use: ['Secondary content under a clear label.'],
    avoid: ['Hiding what the person must read or act on.'],
    a11y: ['A native <details>/<summary>: Enter and Space open it, and its state is announced.'],
    api: {
      'Disclosure': modifiers([
        { name: 'details.ds-disclosure', values: 'open (optional)', description: 'The section.' },
        { name: 'summary', values: '', description: 'Its label, with a chevron that turns when open.' },
        { name: '.ds-disclosure__body', values: '', description: 'The content, padded to line up with the label.' },
        { name: 'ds-disclosure--plain', values: 'on the details', description: 'No frame: for a disclosure in the page\'s flow whose content brings its own cards.' },
      ]),
    },
  },
  {
    id: 'action-bar', name: 'Action bar', group: 'Layout', example: 'action-bar',
    summary: 'The main action of a phone screen, fixed to the bottom edge above the safe area: approve, save, send.',
    js: null,
    use: ['One main action (ds-btn--block) and, above it, the line that says what it will do.', 'Leave room under the page\'s content for the bar.'],
    avoid: ['More than one main action.', 'Using it with a tab bar in the same place: hide one, or stack them in the app\'s layout.'],
    a11y: ['It stays in the reading order after the content it acts on.'],
    api: {
      'Action bar': modifiers([
        { name: '.ds-actionbar', values: '', description: 'The bar; its children stack with a small gap.' },
      ]),
    },
  },
  {
    id: 'title-bar', name: 'Title bar', group: 'Navigation', example: 'title-bar',
    summary: 'The top of a phone app\'s screen: the brand or a back link, the title centred with a line under it, and icon buttons.',
    js: null,
    use: ['One per screen, usually sticky at the top.', 'The line under the title names the context (a workspace); make it a button when it opens a picker.'],
    avoid: ['More than two or three trailing icons: move the rest into a menu or settings.'],
    a11y: ['The title is the screen\'s h1.', 'Icon buttons need aria-label; the current screen\'s has aria-current="page".', 'A short button under the title still gets a 44px tap target.'],
    api: {
      'Title bar': modifiers([
        { name: 'header.ds-titlebar', values: '', description: 'Three columns: lead, main, trail.' },
        { name: '.ds-titlebar__lead', values: '', description: 'The brand or a back link, on the left.' },
        { name: '.ds-titlebar__main', values: 'h1.ds-titlebar__title + .ds-titlebar__sub', description: 'The centred title and the line under it (span, or button to open a picker).' },
        { name: '.ds-titlebar__trail', values: 'icon-only ds-btn', description: 'Icon buttons on the right.' },
      ]),
    },
  },
  {
    id: 'inline-confirm', name: 'Inline confirmation', group: 'Overlays', example: 'inline-confirm',
    summary: 'The question that takes a button\'s place before it acts, with Cancel and the action: no dialog on a phone.',
    js: null,
    use: ['Actions that can\'t be taken back, asked where they were tapped: "Refuse this draft?".', 'The action repeats the verb ("Refuse"), Cancel comes first.', 'ds-confirm--go for an action that is safe but final (approve and publish).'],
    avoid: ['Several questions open at once.'],
    a11y: ['role="alertdialog" with aria-label: the question is announced.', 'Move the focus to Cancel when it opens, and back to the button when it closes.'],
    api: {
      'Inline confirmation': modifiers([
        { name: 'div.ds-confirm', values: 'role="alertdialog" aria-label', description: 'The question, in the danger colour. Add ds-confirm--go for the accent.' },
        { name: 'p.ds-confirm__text', values: '', description: 'What will happen.' },
        { name: '.ds-confirm__actions', values: 'Cancel, then the action', description: 'The buttons, sharing the width.' },
      ]),
    },
  },
  {
    id: 'chip', name: 'Chip', group: 'Display', example: 'chip',
    summary: 'A compact label for something an item belongs to, like the lists a place is in. It can carry a colour dot, a second line and its own small actions.',
    js: null,
    use: ['A set of memberships or tags, wrapping onto more lines.', 'A second line (ds-chip__note) for a short note or a state such as "Not yet in Kakao Map".', 'ds-chip--pending for something not done yet.'],
    avoid: ['Using chips as buttons that do one thing: use a button.', 'More than two actions in one chip.'],
    a11y: ['Put chips in a list (ul.ds-chips) and name the list.', 'Each action is a button whose name says what and which chip: "Remove from Jeju cafés".', 'The dot is decorative: the label names the item.'],
    api: {
      'Elements and classes': [
        { name: 'ul.ds-chips', values: 'aria-label', description: 'The set of chips.' },
        { name: '.ds-chip', values: '+ ds-chip--pending; style="--ds-chip-dot: <colour>"', description: 'One chip, 44px tall. The dot colour is data (a list colour), so it is set inline.' },
        { name: '.ds-chip__dot', values: 'aria-hidden="true"', description: 'Optional colour dot.' },
        { name: '.ds-chip__main', values: '.ds-chip__label, .ds-chip__note', description: 'The name and an optional second line.' },
        { name: 'button.ds-chip__action', values: 'aria-label', description: 'A small icon action: remove, edit, colour.' },
      ],
    },
  },
  {
    id: 'list-rows', name: 'List rows', group: 'Display', example: 'list-rows',
    summary: 'Rows of items in a scrolling list: a lead dot or icon, a title with a meta line, and a trailing action, value or chevron. A whole row can be a link.',
    js: null,
    use: ['Lists of places, lists, links, search results.', 'Make the row a link (a.ds-list__link) when the row opens the item; put buttons in the trail when it has actions.', 'Keep the meta line to one short fact or two joined with a middle dot.'],
    avoid: ['A row that is a link and also has buttons inside the link.', 'Tables of many columns: use the table.'],
    a11y: ['It is a real list, so its length is announced.', 'Rows are at least 52px tall; buttons in the trail are 44px and named.', 'Mark text in another language with lang.'],
    api: {
      'Elements and classes': [
        { name: 'ul.ds-list', values: 'li.ds-list__item', description: 'The list and its rows, with dividing lines.' },
        { name: 'a.ds-list__link', values: '', description: 'Optional: the whole row as a link.' },
        { name: '.ds-list__lead', values: 'svg.ds-icon or span.ds-list__dot', description: 'Icon or colour dot (style="--ds-list-dot: <colour>").' },
        { name: '.ds-list__main', values: '.ds-list__title, .ds-list__meta', description: 'The title and one muted line.' },
        { name: '.ds-list__trail', values: '', description: 'A value, a chevron or buttons.' },
      ],
    },
  },
  {
    id: 'tab-bar', name: 'Tab bar', group: 'Navigation', example: 'tab-bar',
    summary: 'The bottom navigation of a phone app: three to five main places, each an icon with a short label.',
    js: null,
    use: ['Three to five top-level places of an app on phones.', 'Fix it to the bottom of the screen in the app\'s layout; it already leaves room for the home indicator.', 'On wide screens, move the same links to a sidebar or header.'],
    avoid: ['Actions ("Add", "Share"): the tab bar only navigates.', 'Icons without labels.'],
    a11y: ['It is a labelled <nav> of links; the current one has aria-current="page".', 'Items are at least 56px tall.', 'The current item is also bolder in colour, never shown by colour alone: the icon and label stay.'],
    api: {
      'Elements and classes': [
        { name: 'nav.ds-tabbar', values: 'aria-label', description: 'The bar.' },
        { name: 'a.ds-tabbar__item', values: 'aria-current="page"', description: 'One place: an icon (svg.ds-icon) then its label.' },
      ],
    },
  },
  {
    id: 'search-field', name: 'Search field', group: 'Forms', example: 'search-field',
    summary: 'A text input for searching, with a search icon and a clear button.',
    js: null,
    use: ['Show the clear button only when there is text, and move focus back to the input after clearing.', 'Wrap it in a form with role="search".'],
    avoid: ['A placeholder as the only label.'],
    a11y: ['The input has a label or aria-label; the icon is decorative.', 'The clear button is 44px and named ("Clear the search").'],
    api: {
      'Elements and classes': [
        { name: '.ds-search', values: 'form role="search"', description: 'The wrapper.' },
        { name: '.ds-search__icon', values: 'svg.ds-icon', description: 'The search icon, inside the input on the left.' },
        { name: 'input.ds-control', values: 'type="search"', description: 'The input, with room for the icon and the clear button.' },
        { name: 'button.ds-search__clear', values: 'aria-label', description: 'Clears the text.' },
      ],
    },
  },
  {
    id: 'progress', name: 'Progress bar', group: 'Feedback', example: 'progress',
    summary: 'How far a long task has got, as a native <progress> in the accent. Without a value it shows that work is going on.',
    js: null,
    use: ['Tasks that take more than a few seconds and have steps: "3 of 8".', 'Say what is happening in its label.'],
    avoid: ['Short waits: use a spinner.'],
    a11y: ['Give it a label (label for=, or aria-label); the value and max are announced.', 'Put the count in text too, so it is not shown by the bar alone.'],
    api: {
      'Elements and classes': [
        { name: 'progress.ds-progress', values: 'value, max', description: 'The bar. Leave out value for an indeterminate one.' },
      ],
    },
  },
  {
    id: 'details-list', name: 'Details list', group: 'Display', example: 'details-list',
    summary: 'Facts about one thing, like an account: each label sits above its value, with an optional action on the right of the row.',
    js: null,
    use: ['Settings and account pages: a few facts, each with its own edit action.', 'Show "-" for an empty value rather than hiding the row.'],
    avoid: ['Long values: link to their own page.'],
    a11y: ['It is a <dl>: each row is a <div> with a <dt> and a <dd>.', 'Name the action by what it changes: "Edit your name".'],
    api: {
      'Elements and classes': [
        { name: 'dl.ds-details', values: '', description: 'The list.' },
        { name: '.ds-details__row', values: 'dt, dd', description: 'One fact: label, then value.' },
        { name: 'dd.ds-details__action', values: 'button', description: 'Optional action, on the right of the row. A <dd>, since a row may hold only <dt> and <dd>.' },
      ],
    },
  },
  {
    id: 'swatches', name: 'Colour swatches', group: 'Forms', example: 'swatches',
    summary: 'A choice of colours, as radio buttons drawn as round swatches.',
    js: null,
    use: ['Choosing a colour for an item, like a list or a marker.', 'Name each colour in its aria-label.'],
    avoid: ['A colour that is the only way to tell items apart elsewhere: pair it with a name.'],
    a11y: ['They are native radio buttons in a <fieldset> with a <legend>, so arrow keys move between them.', 'Each swatch is 44px; the chosen one has an outline, and focus a ring.'],
    api: {
      'Elements and classes': [
        { name: 'fieldset.ds-swatches', values: 'legend', description: 'The group.' },
        { name: 'label.ds-swatch', values: 'style="--ds-swatch: <colour>"', description: 'One colour. The colour is data, so it is set inline.' },
        { name: 'input[type=radio]', values: 'aria-label, name', description: 'The choice, covering the swatch.' },
        { name: 'span.ds-swatch__dot', values: '', description: 'The drawn swatch.' },
        { name: 'button.ds-swatch', values: 'aria-pressed, aria-label', description: 'Instead of label and radio, when choosing a colour acts at once (saves it): arrow keys then move focus without choosing.' },
      ],
    },
  },
  {
    id: 'app-shell', name: 'App shell', group: 'Layout', example: 'app-shell',
    summary: 'The frame of a dashboard: a sidebar of icon links, a top bar with the page title and actions, and the main area. Below 860px the sidebar becomes a drawer.',
    js: { import: "import '@nyt87/ui/menu'", size: '0.5 KB' },
    use: ['One h1 per page, in the top bar.', 'Group related destinations; mark the current one with aria-current="page".', 'Pair every nav link with an icon from @nyt87/icons so the same section looks the same across products.'],
    avoid: ['More than about eight sidebar links: use headings to group them.', 'Putting page actions in the sidebar: they belong in the top bar.'],
    a11y: ['The sidebar is a labelled landmark and its links sit in a <nav>.', 'The toggle is a disclosure button with aria-expanded and aria-controls; Esc, a click outside and choosing a link close the drawer.', 'The toggle is only visible below 860px, where the sidebar is hidden.'],
    api: {
      'Elements and classes': [
        { name: '.ds-app', values: '--app-height', description: 'Grid with sidebar, bar and main. --app-height limits the height inside a frame (default full viewport).' },
        { name: 'aside.ds-app__sidebar', values: 'id, aria-label', description: 'The sidebar. Opens as a drawer by setting data-open on narrow screens.' },
        { name: 'header.ds-app__bar', values: '.ds-app__title, .ds-app__bar-actions', description: 'Top bar.' },
        { name: 'button.ds-app__toggle', values: 'aria-controls, aria-expanded', description: 'Opens the sidebar drawer. Hidden on wide screens.' },
        { name: '.ds-app__scrim', values: 'after the sidebar', description: 'Dims the page behind the open drawer.' },
        { name: 'ul.ds-nav', values: 'a.ds-nav__link, li.ds-nav__heading', description: 'Sidebar links and group headings.' },
        { name: 'main.ds-app__main', values: '', description: 'Page content.' },
      ],
    },
  },
  {
    id: 'data-table', name: 'Data table', group: 'Display', example: 'data-table',
    summary: 'Extras on top of Table for lists of records: a toolbar for filter and bulk actions, sortable headers, selected rows, row actions and an empty row.',
    js: null,
    use: ['Put filter and bulk actions in the toolbar above the table.', 'Mark only the sorted column with aria-sort; the others "none".', 'Use ds-table--dense for long lists.'],
    avoid: ['Sorting by colour or icon alone.', 'More than two actions per row: use a side sheet.'],
    a11y: ['Sort buttons are real <button>s inside the <th>; aria-sort carries the direction.', 'A selected row is tinted; tint is not enough on its own, so pair it with a checked checkbox in the row.', 'Icon-only row actions need aria-label.'],
    api: {
      'Elements and classes': [
        { name: '.ds-toolbar', values: '.ds-toolbar__grow, .ds-toolbar__end', description: 'Filter field and actions above the table.' },
        { name: 'th[aria-sort]', values: 'ascending | descending | none', description: 'Sorted state; wrap the label in button.ds-table__sort.' },
        { name: 'tr[data-selected]', values: '', description: 'Selected row tint.' },
        { name: 'td.ds-table__actions', values: '', description: 'Right-aligned, shrink-to-fit actions cell.' },
        { name: 'td.ds-table__empty', values: 'colspan', description: 'The "nothing here" row.' },
        { name: 'ds-table--dense', values: 'on table', description: 'Tighter rows.' },
      ],
    },
  },
  {
    id: 'pager', name: 'Pager', group: 'Navigation', example: 'pager',
    summary: 'Previous, next and numbered pages with a "showing" summary.',
    js: null,
    use: ['Use links when each page has a URL, buttons when the list updates in place.', 'Show the range and total.'],
    avoid: ['Pages of 5 rows: raise the page size.', 'Infinite lists with no way to reach the end.'],
    a11y: ['A labelled <nav>; the current page has aria-current="page".', 'Each item has an aria-label ("Page 2", "Next page"): icons alone are not names.', 'Disabled items use aria-disabled="true" so they stay discoverable.'],
    api: {
      'Elements and classes': [
        { name: 'nav.ds-pager', values: 'aria-label', description: 'Wrapper: summary on the left, list on the right.' },
        { name: 'ul.ds-pager__list', values: '', description: 'The row of items.' },
        { name: '.ds-pager__item', values: 'a or button; aria-current, aria-disabled', description: 'One page or step.' },
      ],
    },
  },
  {
    id: 'side-sheet', name: 'Side sheet', group: 'Overlays', example: 'side-sheet',
    summary: 'A panel docked to the right edge for details and edit forms that should not leave the list. A native dialog, like Modal.',
    js: { import: "import '@nyt87/ui/modal'", size: '0.33 KB' },
    use: ['Details or editing of one record while the list stays in context.', 'Put the primary action in the footer.'],
    avoid: ['Stacking a sheet over a modal.', 'Long multi-step flows: give them a page.'],
    a11y: ['Native <dialog>: focus is trapped, Esc closes it and focus returns to the opener.', 'Name it with aria-labelledby; the close button needs aria-label.', 'It is full width on phones.'],
    api: {
      'Elements and classes': [
        { name: 'dialog.ds-modal.ds-sheet', values: '+ ds-sheet--lg', description: 'The sheet. Same open and close attributes as Modal.' },
        { name: '.ds-sheet__head', values: '.ds-modal__title + close button', description: 'Title row with a close button.' },
        { name: '.ds-modal__body, .ds-modal__foot', values: '', description: 'Scrolling content and footer actions, as in Modal.' },
      ],
    },
  },
  {
    id: 'tooltip', name: 'Tooltip', group: 'Overlays', example: 'tooltip',
    summary: 'Short supplementary text for a control, shown on hover and keyboard focus.',
    js: null,
    use: ['Explain an icon-only control or add a short hint.', 'One short sentence.'],
    avoid: ['Essential information, links or buttons inside it: use a popover or text on the page.', 'Tooltips on touch-only features.'],
    a11y: ['The trigger references the text with aria-describedby, and the control still has its own accessible name.', 'It appears on focus as well as hover and never takes focus itself.'],
    api: {
      'Elements and classes': [
        { name: 'span.ds-tip', values: '+ ds-tip--below', description: 'Wrapper around the trigger and the text.' },
        { name: 'span.ds-tip__text', values: 'role="tooltip", id', description: 'The text. Reference its id from the trigger.' },
      ],
    },
  },
  {
    id: 'skeleton', name: 'Skeleton', group: 'Feedback', example: 'skeleton',
    summary: 'A placeholder shaped like the content that is loading.',
    js: null,
    use: ['Match the shape and rough size of the real content to avoid layout shift.', 'Use for waits longer than about a second.'],
    avoid: ['Skeletons for a spinner-sized wait.', 'Leaving them in after an error: show an alert instead.'],
    a11y: ['Mark the loading region aria-busy="true" and include a screen-reader-only "Loading …" message.', 'Skeleton shapes are aria-hidden; the shimmer stops under reduced motion.'],
    api: {
      'Elements and classes': [
        { name: '.ds-skeleton', values: '--text | --title | --block', description: 'A placeholder bar. Set width inline if needed.' },
      ],
    },
  },
  {
    id: 'button', name: 'Button', group: 'Actions', example: 'button',
    summary: 'Triggers an action. The same classes style a link that acts like a button.',
    js: null,
    use: ['One primary button per view or dialog.', 'Verbs for labels: "Save", "Import file", not "OK".', 'Use danger only for destructive, irreversible actions; danger-outline for the same action when it is not the main one (a row or toolbar).'],
    avoid: ['A <button> to navigate: use a link.', 'Several primary buttons side by side.', 'Disabling without saying why nearby.'],
    a11y: ['Always write type="button" outside a form, so it never submits by accident.', 'Loading: set aria-busy="true" and disabled, and keep the label so the width does not jump.', 'To say why a button can\'t act, use aria-disabled="true" instead of disabled: it looks the same but still takes the click.', 'An icon-only button needs aria-label.', 'ds-btn--lg is 44px; where the pointer is a finger, --sm and --md grow to 44px too.'],
    api: {
      'Button': modifiers([
        { name: '.ds-btn', values: '', description: 'Required base class.' },
        { name: 'variant', values: 'ds-btn--primary | --secondary | --ghost | --danger | --danger-outline', description: 'Visual weight.' },
        { name: 'ds-btn--link', values: '', description: 'A text action in the link colour, for a sentence or a table row ("Edit", "Copy").' },
        { name: 'ds-btn--quiet-danger', values: '', description: 'A destructive row action that reads as muted text and turns red when pointed at or focused. Confirm it in a dialog that carries the red.' },
        { name: 'ds-btn--inline', values: 'with --link', description: 'No height or padding: sits inside a line of text.' },
        { name: 'size', values: 'ds-btn--sm | --md | --lg', description: '32px, 40px or 44px tall.' },
        { name: 'ds-btn--icon-only', values: '', description: 'A square button for one icon. Needs aria-label.' },
        { name: 'ds-btn--block', values: '', description: 'Full width of its container: the one main action at the foot of a phone screen or a sheet.' },
        { name: 'ds-btn--floating', values: 'with ds-btn--icon-only ds-btn--lg', description: 'A raised, round button that sits over content such as a map.' },
        { name: 'svg.ds-icon', values: 'aria-hidden="true"', description: 'A decorative icon before the label, from @nyt87/icons. An icon-only button still needs aria-label. The hidden attribute hides one, so a toggle can hold two icons and show one.' },
        { name: 'span.ds-spinner', values: 'inside a busy button', description: 'Shows progress while aria-busy.' },
        { name: 'button.ds-chip', values: 'aria-pressed (optional)', description: 'A chip that is a button: one that acts (a suggested time), or a toggle with aria-pressed, the pressed ones picked.' },
        { name: 'ds-list--cards', values: 'on the list', description: 'Each row its own bordered card, for items that each carry a state.' },
        { name: 'ds-list__item--ok | --warn | --danger', values: 'with ds-list--cards', description: 'The state as the card\'s border colour; say the state in words too (the meta line or a label).' },
        { name: 'span.ds-tabbar__icon', values: 'icon + span.ds-count', description: 'An icon with a count on its corner. Say the count in the item\'s label too (aria-label).' },
        { name: 'ds-sheet--adaptive', values: 'with ds-sheet--bottom', description: 'A bottom sheet on phones, a centred dialog (at most 45rem) from 64rem wide.' },
        { name: 'button.ds-list__link', values: 'aria-current="true" on the current one', description: 'A row that acts rather than goes somewhere (pick a workspace). In ds-list--cards the current one takes the accent border.' },
      ]),
    },
  },
  {
    id: 'input', name: 'Input, textarea, select', group: 'Forms', example: 'input',
    summary: 'Text-like form controls with a visible label, optional hint and error.',
    js: null,
    use: ['Always give a label; use placeholder only for an example value.', 'Put the fix in the error: "Enter a valid email", not "Invalid".'],
    avoid: ['Hiding the label.', 'Colour-only error states: the message is always shown.'],
    a11y: ['Connect label and control with for / id, and hint and error with aria-describedby.', 'An invalid control has aria-invalid="true", and its message has role="alert" so it is announced.', 'The border uses --border-strong (3:1 against the surface).'],
    api: {
      'Field': modifiers([
        { name: '.ds-field', values: '', description: 'Wrapper: label, control, hint, error.' },
        { name: 'label.ds-field__label', values: 'for="id"', description: 'Visible label. Add span.ds-field__req (aria-hidden) after required fields.' },
        { name: 'p.ds-field__hint', values: 'id', description: 'Help text. Reference it from aria-describedby.' },
        { name: 'p.ds-field__error', values: 'id, role="alert"', description: 'Error message. Reference it from aria-describedby and set aria-invalid on the control.' },
      ]),
      'Controls': modifiers([
        { name: '.ds-control', values: 'on <input>, <select>, <textarea>', description: 'Required class for every text-like control.' },
        { name: 'ds-control--select', values: 'on <select>', description: 'Adds the chevron.' },
        { name: 'ds-control--area', values: 'on <textarea>', description: 'Padding and vertical resize.' },
      ]),
    },
  },
  {
    id: 'choice', name: 'Checkbox, switch', group: 'Forms', example: 'choice',
    summary: 'Checkbox for a choice that is submitted later. Switch for a setting that applies immediately.',
    js: null,
    use: ['Switch labels describe the setting, not the action ("Background sync").', 'Use the hint to explain the effect.'],
    avoid: ['A switch inside a form that needs a Save button.', 'Negative labels ("Disable X").'],
    a11y: ['Native checkbox inputs: keyboard and form behaviour come for free.', 'The switch has role="switch".', 'The whole label is clickable.'],
    api: {
      'Choice': modifiers([
        { name: 'label.ds-choice', values: '', description: 'Wraps the input and its text, so the whole row is clickable.' },
        { name: 'input.ds-choice__box', values: 'type="checkbox"', description: 'The checkbox.' },
        { name: 'input.ds-switch', values: 'type="checkbox" role="switch"', description: 'The switch.' },
        { name: 'span.ds-choice__text', values: '+ span.ds-choice__hint', description: 'Label text and an optional hint line.' },
      ]),
    },
  },
  {
    id: 'segmented', name: 'Segmented', group: 'Forms', example: 'segmented',
    summary: 'Pick exactly one of two to five short options, such as a chart metric or a view mode.',
    js: null,
    use: ['Options that change the view in place.', 'Short labels (one or two words).'],
    avoid: ['More than five options: use a select.', 'Navigation between pages: use tabs or links.'],
    a11y: ['A radiogroup of native radios: arrow keys move and select, with no script.', 'aria-label names the group.', 'With buttons: role="group" and aria-pressed on each; the group\'s label still names the choice.'],
    api: {
      'Segmented': modifiers([
        { name: 'div.ds-seg', values: 'role="radiogroup" aria-label', description: 'The group. Add ds-seg--sm or ds-seg--md.' },
        { name: 'label.ds-seg__item', values: 'input[type=radio] + span', description: 'One option. Radios share a name.' },
        { name: 'button.ds-seg__item', values: 'aria-pressed; in div.ds-seg role="group"', description: 'For a choice that acts at once (a filter): buttons instead of radios, the pressed one is the current choice.' },
        { name: 'ds-seg--block', values: 'on the group', description: 'The full width, the options sharing it.' },
        { name: 'ds-seg--grid', values: 'on the group; --ds-seg-cols', description: 'Rows of --ds-seg-cols (default 3) options, for six or so.' },
      ]),
    },
  },
  {
    id: 'file-drop-zone', name: 'File drop zone', group: 'Forms', example: 'file-drop-zone',
    summary: 'Drag-and-drop target that is also a normal file picker.',
    js: { import: "import '@nyt87/ui/drop'", size: '0.44 KB' },
    use: ['Say which formats are accepted.'],
    avoid: ['Drag-only upload.'],
    a11y: ['The "Choose file" button covers keyboard and touch users.'],
    api: {
      'Markup': modifiers([
        { name: '.ds-drop', values: '', description: 'The zone. Gets ds-drop--over while a file is dragged over it.' },
        { name: 'input[type=file]', values: 'hidden, accept, multiple', description: 'The real picker. Cleared after each selection.' },
        { name: 'button[data-ds-drop-pick]', values: '', description: 'Opens the picker.' },
      ]),
      'Event': modifiers([
        { name: 'ds-files', values: 'detail.files: File[]', description: 'Fired on the zone (and bubbles) for dropped or chosen files.' },
      ]),
    },
  },
  {
    id: 'card', name: 'Card', group: 'Display', example: 'card',
    summary: 'A raised surface that groups related content, with an optional header.',
    js: null,
    use: ['Group things that belong together.', 'Pick the heading level (h2, h3, h4) so the page outline stays correct.'],
    avoid: ['Cards inside cards.', 'Using a card for a single line of text.'],
    a11y: ['Use a <section> so the title is a real heading in the outline.'],
    api: {
      'Card': modifiers([
        { name: '.ds-card', values: '', description: 'The surface.' },
        { name: 'header.ds-card__head', values: '.ds-card__title + .ds-card__actions', description: 'Optional header: title and controls.' },
        { name: '.ds-card__body', values: '', description: 'The content.' },
      ]),
    },
  },
  {
    id: 'badge', name: 'Badge', group: 'Display', example: 'badge',
    summary: 'A short status or category label.',
    js: null,
    use: ['One or two words.', 'Pick the tone by meaning: ok = healthy, warn = needs attention soon, danger = broken.'],
    avoid: ['Relying on colour alone: the text always carries the meaning.', 'Using accent for status.'],
    a11y: ['Text colour is --fg; the tone is a dot and tint, so contrast does not depend on the tone.'],
    api: {
      'Badge': modifiers([
        { name: '.ds-badge', values: '', description: 'The label. Start it with span.ds-badge__dot (aria-hidden).' },
        { name: 'tone', values: 'ds-badge--accent | --ok | --warn | --danger', default: 'neutral', description: 'Meaning of the label.' },
      ]),
    },
  },
  {
    id: 'stat', name: 'Stat', group: 'Display', example: 'stat',
    summary: 'Key numbers at a glance, in a responsive grid.',
    js: null,
    use: ['Put the unit in .ds-stat__unit, not in the number.', 'Four to six stats per grid.'],
    avoid: ['Long text values.', 'Stats with no label.'],
    a11y: ['A definition list: each value is announced with its label.', 'Numbers use tabular figures so they do not jitter.'],
    api: {
      'Stat': modifiers([
        { name: 'dl.ds-stats', values: '', description: 'The grid.' },
        { name: '.ds-stat', values: 'dt.ds-stat__label + dd.ds-stat__value', description: 'One figure.' },
        { name: '.ds-stat__num, .ds-stat__unit, .ds-stat__hint', values: 'inside the dd', description: 'The number, a smaller unit, and a context line.' },
      ]),
    },
  },
  {
    id: 'table', name: 'Table', group: 'Display', example: 'table',
    summary: 'A styled native table inside a horizontal scroller.',
    js: null,
    use: ['Use <th scope="col"> and <th scope="row">.', 'Add class "ds-num" to numeric cells to right-align them.'],
    avoid: ['Layout tables.', 'Hiding columns on mobile: let it scroll, or stack the rows with ds-table--stack.'],
    a11y: ['The <caption> names the table; use class "ds-sr-only" to hide it visually but keep it for screen readers.', 'The scroller is focusable (tabindex="0") so keyboard users can scroll it, and has role="region" with a label.'],
    api: {
      'Table': modifiers([
        { name: 'div.ds-table-wrap', values: 'role="region" aria-label tabindex="0"', description: 'Horizontal scroller.' },
        { name: 'table.ds-table', values: '', description: 'The table.' },
        { name: 'caption.ds-sr-only | .ds-table__caption', values: '', description: 'Hidden or visible caption.' },
        { name: '.ds-num', values: 'on th or td', description: 'Right-aligned, tabular numbers.' },
        { name: 'ds-table--wrap', values: 'on table', description: 'Cells wrap and align to the top, for tables of sentences.' },
        { name: 'ds-table--stack', values: 'on table; data-label on each cell', description: 'Under 40rem each row stacks into "label: value" lines; the header row stays for screen readers.' },
      ]),
    },
  },
  {
    id: 'code-block', name: 'Code block', group: 'Display', example: 'code-block',
    summary: 'A monospace block with a copy button, for commands, IDs and payloads.',
    js: { import: "import '@nyt87/ui/copy'", size: '0.33 KB' },
    use: ['Identifiers, commands and JSON: they are never translated.'],
    avoid: ['Long files: link to them.'],
    a11y: ['The <pre> is focusable (tabindex="0") so long lines can be scrolled by keyboard.', 'The copy button is a live region and announces "Copied".'],
    api: {
      'Code block': modifiers([
        { name: '.ds-code', values: '.ds-code__bar + pre', description: 'The block.' },
        { name: 'button.ds-code__copy', values: 'data-ds-copy', description: 'Copies the text of the <pre> in the same block. Use data-ds-copy="#id" to copy another element.' },
        { name: 'data-copied-label', values: 'string', default: "'Copied'", description: 'Translate the confirmation.' },
      ]),
    },
  },
  {
    id: 'alert', name: 'Alert', group: 'Feedback', example: 'alert',
    summary: 'An inline message about the state of the page or an operation.',
    js: null,
    use: ['Say what happened and what to do next.', 'Offer the fix in ds-alert__action (retry, reconnect).'],
    avoid: ['Stacking several alerts.', 'Using danger for things the user cannot act on.'],
    a11y: ['warn and danger use role="alert" (announced at once); info and ok use role="status".', 'Never colour-only: the left bar is reinforced by the title.'],
    api: {
      'Alert': modifiers([
        { name: '.ds-alert', values: 'role="alert" | role="status"', description: 'The message. Use alert for warn and danger.' },
        { name: 'tone', values: 'ds-alert--ok | --warn | --danger', default: 'info', description: 'Severity.' },
        { name: '.ds-alert__main', values: 'p.ds-alert__title + .ds-alert__body', description: 'Summary and details.' },
        { name: '.ds-alert__action', values: '', description: 'A button, usually.' },
      ]),
    },
  },
  {
    id: 'empty-state', name: 'Empty state', group: 'Feedback', example: 'empty-state',
    summary: 'What to show when there is nothing yet.',
    js: null,
    use: ['Explain what will appear here and how to get it.', 'Include one clear primary action.'],
    avoid: ['A bare "No data".'],
    a11y: ['The icon is decorative: aria-hidden="true".'],
    api: {
      'Empty state': modifiers([
        { name: '.ds-empty', values: '', description: 'The container.' },
        { name: '.ds-empty__icon, __title, __body, __action', values: '', description: 'Optional glyph, short statement, next-step explanation, primary action.' },
      ]),
    },
  },
  {
    id: 'spinner', name: 'Spinner', group: 'Feedback', example: 'spinner',
    summary: 'Indicates work in progress when duration is unknown.',
    js: null,
    use: ['Pair with a label for longer waits.'],
    avoid: ['Spinners for under ~300 ms.'],
    a11y: ['role="status" with an aria-label; make it aria-hidden when it sits inside something already labelled (a busy button).', 'Spins slower under prefers-reduced-motion.'],
    api: {
      'Spinner': modifiers([
        { name: 'span.ds-spinner', values: 'role="status" aria-label', description: 'The spinner.' },
        { name: '--ds-spinner-size', values: 'CSS length', default: '1.25rem', description: 'Set it in style="" to resize.' },
      ]),
    },
  },
  {
    id: 'tabs', name: 'Tabs', group: 'Navigation', example: 'tabs',
    summary: 'Switch between sibling panels of the same page.',
    js: { import: "import '@nyt87/ui/tabs'", size: '0.5 KB' },
    use: ['Two to six tabs with short labels.', 'Write the initial state in the markup: the selected tab, tabindex="-1" on the others, hidden on the other panels.'],
    avoid: ['Tabs that change the URL or page: use links (see Links as tabs).', 'Hiding content the user must see.'],
    a11y: ['The full WAI-ARIA tabs pattern: arrow keys, Home and End; only the active tab is in the tab order.', 'Each panel is labelled by its tab.'],
    api: {
      'Markup': modifiers([
        { name: '.ds-tabs', values: '', description: 'Container for the list and panels.' },
        { name: '[role=tablist].ds-tabs__list', values: 'aria-label', description: 'The tab list.' },
        { name: 'button[role=tab].ds-tabs__tab', values: 'id, aria-controls, aria-selected, tabindex', description: 'One tab.' },
        { name: '[role=tabpanel].ds-tabs__panel', values: 'id, aria-labelledby, tabindex="0", hidden', description: 'One panel.' },
      ]),
      'Links as tabs': modifiers([
        { name: 'nav > .ds-tabs__list > a.ds-tabs__tab', values: 'aria-current="page" on the current one', description: 'Sections of a page that each have their own URL. No tabs.js and no tab roles: they are links.' },
      ]),
      'Event': modifiers([
        { name: 'ds-tab-change', values: 'detail.id', description: 'Fired on the chosen tab (and bubbles).' },
      ]),
    },
  },
  {
    id: 'modal', name: 'Modal', group: 'Overlays', example: 'modal',
    summary: 'A focused dialog that blocks the page until dismissed.',
    js: { import: "import '@nyt87/ui/modal'", size: '0.26 KB' },
    use: ['Short, self-contained tasks.', 'Title says what the dialog is for; the footer holds the actions.'],
    avoid: ['Long flows: use a page.', 'A modal on top of a modal.'],
    a11y: ['Built on the native <dialog>: focus is trapped, Esc closes, the page behind is inert, focus returns to the opener.', 'aria-labelledby points at the title.'],
    api: {
      'Markup': modifiers([
        { name: 'dialog.ds-modal', values: 'id, aria-labelledby + ds-modal--sm | --md | --lg', description: 'The dialog: 24, 32 or 48 rem wide.' },
        { name: '.ds-modal__panel', values: 'h2.ds-modal__title + .ds-modal__body + .ds-modal__foot', description: 'Title, content and actions.' },
      ]),
      'Attributes': modifiers([
        { name: '[data-ds-modal-open]', values: 'dialog id', description: 'On any element: opens that dialog.' },
        { name: '[data-ds-modal-close]', values: '', description: 'On any element inside: closes the dialog. A click on the backdrop closes it too.' },
      ]),
    },
  },
  {
    id: 'theme-scope', name: 'Theme scope', group: 'Theming', example: 'theme-scope',
    summary: 'Re-colour everything inside an element with your own colours, in light and dark mode, without writing global CSS. Use the theme builder to pick colours that pass contrast.',
    js: { import: "import '@nyt87/ui/theme-scope'", size: '0.6 KB + 1.5 KB contrast checker' },
    use: ['List only the tokens you change; the rest inherit from the brand.', 'Provide both light and dark values for the accent family: accent, on-accent, accent-ink, ring.', 'For a whole product, generate CSS once with defineTheme and set data-accent instead: no script at all (see the theme builder).'],
    avoid: ['Changing status colours (ok, warn, danger): they carry meaning.', 'Overriding tokens with hex values in component CSS.', 'Using a pale accent: on-accent text must reach 4.5:1.'],
    a11y: ['The theme is checked against the same WCAG rules as the built-in themes; failures are logged to the console and fired as an event.', 'Unknown token names throw, so typos do not silently do nothing.'],
    api: {
      '<ds-theme-scope>': modifiers([
        { name: 'light', values: 'JSON of colour tokens', description: 'Overrides for light mode.' },
        { name: 'dark', values: 'JSON of colour tokens', description: 'Overrides for dark mode (OS preference or data-theme="dark").' },
        { name: 'ds-contrast-failures', values: 'event, detail.failures', description: 'Fired (and bubbles) when the colours fail contrast.' },
      ]),
    },
  },
];

export const groupOrder: ComponentDoc['group'][] = ['Layout', 'Actions', 'Forms', 'Display', 'Feedback', 'Navigation', 'Overlays', 'Theming'];
