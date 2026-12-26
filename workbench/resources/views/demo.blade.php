<x-sui::layout title="Simplest UI · Package workbench" brand="Simplest UI" theme="dark" theme-toggle account-links mobile-navigation header-floating>
    <x-slot:alerts>
        <x-sui::alert variant="info" title="Shell-level alert">
            This banner comes from the layout's <code>alerts</code> slot and stays on every page.
        </x-sui::alert>
        <x-sui::alert variant="warning" title="Second alert">
            Multiple alerts share the region as grid items.
        </x-sui::alert>
    </x-slot:alerts>
    <x-slot:bar>
        <x-sui::brand href="/">@include('laravel-simplest-ui::partials.brand-logo')</x-sui::brand>
        <span>Workbench global bar</span>
    </x-slot:bar>
    <x-slot:sidebar>
        <x-sui::nav label="Workbench sections">
            <x-sui::nav-group-title>Overview</x-sui::nav-group-title>
            <x-sui::nav-item href="/">Layout preview</x-sui::nav-item>
            <x-sui::nav-item href="#stats" active>Dashboard</x-sui::nav-item>
            <x-sui::nav-item href="#forms">Forms</x-sui::nav-item>
            <x-sui::nav-item href="#interactions">Interactions</x-sui::nav-item>
            <x-sui::nav-item href="#overlays">Overlays</x-sui::nav-item>

            <x-sui::nav-group-title>Layout examples</x-sui::nav-group-title>
            <x-sui::nav-item href="/demo/auth/sign-in">Sign in</x-sui::nav-item>
            <x-sui::nav-item href="/demo/auth/register">Create account</x-sui::nav-item>
            <x-sui::nav-item href="/demo/no-sidebar">No sidebar</x-sui::nav-item>
            <x-sui::nav-item href="/demo/nested-flow">Nested overlay flow</x-sui::nav-item>

            <x-sui::nav-group-title>Disabled</x-sui::nav-group-title>
            <x-sui::nav-item href="#billing" disabled>Billing</x-sui::nav-item>
        </x-sui::nav>
    </x-slot:sidebar>
    <x-slot:controls>
        <x-sui::button size="sm" variant="primary" data-open="filters">Open filters</x-sui::button>
    </x-slot:controls>
            <x-sui::alert variant="success" title="Simplest UI is wired up">
                The workbench loads the public CSS and JavaScript entrypoints. The host
                application owns these imports in production.
            </x-sui::alert>

            <section id="stats" class="ui-grid ui-grid--auto">
                <x-sui::stat label="Revenue" value="$12,480" hint="+8.2% vs last month" />
                <x-sui::stat label="Open invoices" value="24" hint="6 due this week" />
                <x-sui::stat label="Active customers" value="318" hint="+12 this month" />
            </section>

            <x-sui::card title="Recent invoices">
                <x-sui::table caption="Invoices with customer, status and total">
                    <thead>
                        <tr>
                            <th scope="col">Invoice</th>
                            <th scope="col">Customer</th>
                            <th scope="col">Status</th>
                            <th scope="col">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>INV-1042</td>
                            <td>Acme</td>
                            <td><x-sui::badge variant="success">Paid</x-sui::badge></td>
                            <td>$1,200</td>
                        </tr>
                        <tr>
                            <td>INV-1041</td>
                            <td>Globex</td>
                            <td><x-sui::badge variant="warning">Pending</x-sui::badge></td>
                            <td>$860</td>
                        </tr>
                        <tr>
                            <td>INV-1040</td>
                            <td>Initech</td>
                            <td><x-sui::badge variant="danger">Overdue</x-sui::badge></td>
                            <td>$2,410</td>
                        </tr>
                    </tbody>
                </x-sui::table>

                <x-slot:footer>
                    <x-sui::button size="sm" variant="ghost">Export</x-sui::button>
                    <x-sui::button size="sm" variant="primary">New invoice</x-sui::button>
                </x-slot:footer>
            </x-sui::card>

            <div id="forms" class="ui-grid ui-grid--auto">
                <x-sui::card title="Settings">
                    <div class="ui-stack">
                        <x-sui::fieldset legend="Notifications">
                            <x-sui::checkbox label="Product updates" name="product_updates" />
                        </x-sui::fieldset>
                        <x-sui::input label="Workspace name" name="workspace" value="Acme" help="Visible to your team." />
                        <x-sui::input label="Billing email" name="billing_email" type="email" error="Use a company address." />
                        <x-sui::select label="Plan" name="plan">
                            <option value="starter">Starter</option>
                            <option value="growth" selected>Growth</option>
                            <option value="scale">Scale</option>
                        </x-sui::select>
                        <x-sui::textarea label="Notes" name="notes" rows="3">Renews on the first of each month.</x-sui::textarea>
                        <x-sui::checkbox label="Email me about invoices" name="invoice_emails" checked />
                        <x-sui::switch label="Enable beta features" name="beta" />
                        <x-sui::radio-group label="Billing cycle">
                            <x-sui::radio name="cycle" value="monthly" label="Monthly" checked />
                            <x-sui::radio name="cycle" value="yearly" label="Yearly" />
                        </x-sui::radio-group>
                    </div>

                    <x-slot:footer>
                        <x-sui::button variant="primary">Save changes</x-sui::button>
                    </x-slot:footer>
                </x-sui::card>

                <div id="interactions" class="ui-stack">
                    <x-sui::card title="Interactions">
                        <div class="ui-stack">
                            <x-sui::tabs value="overview">
                                <x-sui::tab name="overview" label="Overview">
                                    Panels are plain elements marked with <code>data-tab</code>.
                                </x-sui::tab>
                                <x-sui::tab name="activity" label="Activity">
                                    The tablist, focus handling and ARIA wiring come from the
                                    registered <code>sui-tabs</code> element.
                                </x-sui::tab>
                            </x-sui::tabs>

                            <x-sui::accordion>
                                <x-sui::accordion-item title="How are assets loaded?" open>
                                    The workbench owns Vite during development. A host application
                                    imports the same public entrypoints once in production.
                                </x-sui::accordion-item>
                                <x-sui::accordion-item title="Can I use package-assets mode?">
                                    Yes. Publish the package assets and choose package mode to
                                    load the bundled CSS and JavaScript without a host build.
                                </x-sui::accordion-item>
                            </x-sui::accordion>

                            <div class="ui-cluster">
                                <x-sui::dropdown label="Actions">
                                    <button type="button">Edit</button>
                                    <button type="button">Duplicate</button>
                                    <button type="button" aria-disabled="true">Archive</button>
                                </x-sui::dropdown>

                                <x-sui::popover label="Details">
                                    <p>Popover content uses the documented content slot.</p>
                                </x-sui::popover>

                                <x-sui::tooltip content="Rendered with the content attribute" label="Hover me" />

                                <x-sui::button size="sm" data-toast>Show toast</x-sui::button>
                            </div>

                            <x-sui::toast title="Static toast" message="Duration 0 keeps it visible." :duration="0" />
                        </div>
                    </x-sui::card>

                    <x-sui::card title="Loading states">
                        <div class="ui-stack">
                            <x-sui::progress :value="64" label="Storage used" />
                            <div class="ui-cluster">
                                <x-sui::spinner label="Loading records" />
                                <x-sui::spinner size="sm" label="Loading" />
                                <x-sui::chip>Syncing</x-sui::chip>
                                <x-sui::tag variant="success">Available</x-sui::tag>
                            </div>
                            <x-sui::skeleton variant="title" />
                            <x-sui::skeleton variant="text" />
                            <x-sui::skeleton variant="block" />
                            <div class="ui-cluster">
                                <x-sui::avatar initials="JD" />
                                <x-sui::avatar initials="AR" size="sm" />
                                <x-sui::avatar-group>
                                    <x-sui::avatar initials="LM" size="sm" />
                                    <x-sui::avatar initials="KP" size="sm" />
                                </x-sui::avatar-group>
                                <x-sui::interactive-avatar-group label="Project team" show-names>
                                    <x-sui::avatar initials="AL" aria-label="Ada Lovelace" />
                                    <x-sui::avatar initials="GH" aria-label="Grace Hopper" />
                                    <x-sui::avatar initials="KJ" aria-label="Katherine Johnson" />
                                    <x-sui::avatar initials="MJ" aria-label="Mary Jackson" />
                                </x-sui::interactive-avatar-group>
                            </div>
                        </div>
                    </x-sui::card>
                </div>
            </div>

            <x-sui::empty id="overlays" title="No archived invoices">
                Archived invoices will appear here once you archive one.

                <x-slot:action>
                    <x-sui::button size="sm" data-open="confirm">Delete an invoice</x-sui::button>
                </x-slot:action>
            </x-sui::empty>
<x-sui::drawer id="filters" label="Filters" close-label="Close filters">
    <x-slot:title>Filters</x-slot:title>

    <div class="ui-stack">
        <x-sui::input label="Customer" name="customer" />
        <x-sui::select label="Status" name="status">
            <option value="">Any</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
        </x-sui::select>
    </div>

    <x-slot:footer>
        <x-sui::button variant="primary">Apply filters</x-sui::button>
    </x-slot:footer>
</x-sui::drawer>

<x-sui::modal id="confirm" label="Delete invoice" close-label="Close dialog">
    <x-slot:title>Delete invoice</x-slot:title>

    <p>This action cannot be undone.</p>

    <x-slot:footer>
        <x-sui::button variant="danger">Delete</x-sui::button>
    </x-slot:footer>
</x-sui::modal>
</x-sui::layout>
