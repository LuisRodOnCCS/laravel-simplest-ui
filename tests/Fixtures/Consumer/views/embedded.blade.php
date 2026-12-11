<!DOCTYPE html>
<html lang="en"><head>@suiStyles</head><body>
    <main id="host-main">
        <x-sui::app-shell title="Embedded">
            <x-slot:sidebar>
                <x-sui::nav label="Embedded navigation">
                    <x-sui::nav-item href="/fake-consumer/embedded" active>Embedded</x-sui::nav-item>
                </x-sui::nav>
            </x-slot:sidebar>
            Embedded consumer content
        </x-sui::app-shell>
    </main>
    @suiScripts
</body></html>
