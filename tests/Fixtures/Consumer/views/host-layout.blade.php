<!DOCTYPE html>
<html lang="en"><head>@suiStyles</head><body>
    <main id="custom-host">
        <aside>@yield('sidebar')</aside>
        <h1>@yield('title')</h1>
        @yield('content')
    </main>
    @suiScripts
</body></html>
