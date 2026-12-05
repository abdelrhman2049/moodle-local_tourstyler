# User Tour Styler (`local_tourstyler`)

## Short Description

A modern Moodle local plugin designed to transform Moodle's default User Tours into sleek, interactive, and fully customizable onboarding experiences. It provides a real-time visual studio directly inside Site Administration to style cards, animations, dark mode, backdrops, and individual tour steps without writing code or modifying theme files.

## Detailed Description

User Tour Styler elevates Moodle's built-in `tool_usertours` with a polished SaaS-grade User Experience (UX). Built for Moodle 5.0 to 5.3 using native ES Modules (AMD) and Bootstrap 5, it dynamically enhances tour steps at runtime via CSS and JavaScript with zero theme file modifications. Administrators can live-preview every design tweak, match their platform's brand colors in one click, and customize specific icons, colors, and animations for each individual tour step.

## Key Features

- **Live Interactive Studio:** A side-by-side visual builder inside plugin settings with instant live preview before saving changes.
- **Global Presets & Brand Sync:** Choose between Modern SaaS, Glassmorphism, and Minimal Clean presets, with one-click **Match Platform Colors** and **Reset to Default** actions.
- **Per-Tour & Per-Step Customization:** Automatically fetches all Active and Inactive Moodle User Tours and their steps, allowing custom FontAwesome icons, header colors, spotlight rings, and animations per step.
- **Light, Dark & Auto Mode:** Full adaptive support for Light Mode, Dark Mode, or automatic detection based on the active theme or user OS preference.
- **Animated Accent Bar & Text Effects:** Configurable 3-color animated gradient top bar, JavaScript Typewriter effect for titles, and smooth Fade/Blur/Slide animations for step content.
- **Backdrop & Spotlight Control:** Customize the page overlay (Blurred, Solid, Transparent, or Hidden) and highlight target elements clearly in both light and dark themes.
- **Zero Theme Modifications:** Enhances Moodle's default `tool_usertours` markup dynamically via CSS and AMD JavaScript without writing to or deleting files in the Moodle code or theme directories—fully compatible with read-only servers, Docker, Kubernetes, and core/theme upgrades.
- **Custom CSS & Reference:** Built-in Custom CSS editor accompanied by a quick reference table of all available CSS selectors and `:root` variables.

## Requirements & Compatibility

- **Moodle:** 5.0 – 5.3
- **Databases:** Fully compatible with MySQL, MariaDB, and PostgreSQL via the Moodle DML API.
- **Dependencies:** None (works out of the box with Moodle's built-in `tool_usertours`; no Composer packages or external services required).

## Installing via Uploaded ZIP File

1. Log in to your Moodle site as an administrator and go to *Site administration > Plugins > Install plugins*.
2. Upload the ZIP file containing the plugin code. You should only be prompted to add extra details if your plugin type is not automatically detected.
3. Check the plugin validation report and finish the installation.

## Installing Manually

1. Place the contents of this directory into your Moodle codebase:

```text
{your/moodle/dirroot}/local/tourstyler
```

*(For Moodle 5.1+ using the `public/` webroot layout, place it in `{your/moodle/dirroot}/public/local/tourstyler`.)*

2. Log in to your Moodle site as an administrator and go to *Site administration > Notifications* to complete the installation.

Alternatively, run the upgrade script from the command line:

```bash
php admin/cli/upgrade.php
```

## Post-Installation Setup

1. Navigate to *Site administration > Appearance > User Tour Styler*.
2. Ensure **Enable User Tour Styler** is checked.
3. Customize your global style or individual tour steps using the Live Studio and click **Save changes**.

No template overrides or theme modifications are required—styling takes effect immediately on all active Moodle User Tours.

## Privacy

This plugin does not store any personal user data. It implements the Moodle Privacy API null provider (`\core_privacy\local\metadata\null_provider`).

## Uninstalling

1. Navigate to *Site administration > Plugins > Plugins overview*.
2. Locate **User Tour Styler** (`local_tourstyler`) and click **Uninstall**.
3. Remove the plugin directory from your Moodle codebase if prompted, then purge caches.

Because the plugin does not write files into theme directories, uninstalling cleanly restores Moodle's default User Tours styling.

## Support & Issue Tracker

Report bugs, request features, or submit feedback via the public GitHub issue tracker:
https://github.com/abdelrhman2049/moodle-local_tourstyler/issues

## License

Copyright (c) 2026 AbdelrhmanBoghdady <support@learn-ix.com>

This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details.

You should have received a copy of the GNU General Public License along with this program. If not, see <https://www.gnu.org/licenses/>.