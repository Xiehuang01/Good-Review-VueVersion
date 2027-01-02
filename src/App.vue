<template>
  <div 
    class="fixed inset-0 w-full h-[100dvh] font-sans text-slate-800 overflow-hidden"
    :class="hasPhotoBg ? 'bg-slate-950' : 'bg-paper-100'"
    :style='activeBackground ? { backgroundImage: activeBackgroundCss, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" } : {}'
  >
    
    <!-- Custom Background Image Overlay (if image exists) -->
    <div v-if="hasPhotoBg" class="absolute inset-0 bg-gradient-to-b from-slate-950/[0.32] via-slate-950/[0.12] to-slate-950/[0.38]"></div>
    
    <!-- Animated Studio Background (only show if no custom image) -->
    <div v-if="!hasPhotoBg" class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-[-22%] left-[-14%] w-[56vw] h-[56vw] bg-brand-200/50 rounded-full filter blur-3xl animate-blob"></div>
      <div class="absolute top-[-18%] right-[-12%] w-[44vw] h-[44vw] bg-accent-200/35 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
      <div class="absolute top-[36%] left-[26%] w-[46vw] h-[46vw] bg-sky-200/40 rounded-full filter blur-3xl animate-blob animation-delay-3000"></div>
      <div class="absolute bottom-[-18%] right-[-8%] w-[48vw] h-[48vw] bg-brand-200/50 rounded-full filter blur-3xl opacity-70 animate-blob animation-delay-1000"></div>
    </div>

    <!-- Scrollable Container -->
    <div 
      ref="scrollContainerRef"
      class="relative z-10 w-full h-full overflow-y-auto overflow-x-hidden pb-safe motion-safe:scroll-smooth"
      @click="showSettingsDropdown = false"
    >
      <!-- Glass Navigation -->
      <!-- Liquid Glass Navigation (see components/LiquidGlass.vue) -->
      <LiquidGlass
        v-if="!isQuizRoute"
        tag="nav"
        radius="pill"
        :thickness="76"
        :bezel="26"
        :blur="hasPhotoBg ? 0.5 : 0.35"
        :tint="hasPhotoBg ? 'rgba(15, 20, 30, 0.26)' : 'rgba(255, 255, 255, 0.58)'"
        :specular-opacity="0.78"
        class="app-nav lg-keep-tint sticky top-4 z-50 mx-4 sm:mx-8 mt-4 mb-4 transition-all"
        :class="{ 'nav--cc-open': showSettingsDropdown }"
      >
        <div class="app-nav__inner px-4 sm:px-7">
          <div class="app-nav__row flex justify-between items-center h-14 sm:h-16">
            
            <!-- Logo Area -->
            <router-link 
              to="/"
              class="app-nav__logo flex items-center cursor-pointer group select-none flex-shrink-0"
            >
              <img
                :src="logoSrc"
                :srcset="`${logoSrc} 2x, ${logoSrc3x} 3x`"
                alt="Good Review"
                width="40"
                height="40"
                decoding="async"
                draggable="false"
                class="w-9 h-9 sm:w-10 sm:h-10 mr-2 sm:mr-3 shrink-0 drop-shadow-[0_2px_4px_rgb(var(--brand-900)/0.18)] group-hover:scale-110 transition-transform duration-300"
              />
              <span :class="[
                'font-black text-lg sm:text-xl tracking-tight transition-colors',
                hasPhotoBg ? 'text-white drop-shadow-lg group-hover:text-white/90' : 'text-slate-800/90 group-hover:text-brand-600'
              ]">
                <span class="hidden sm:inline">Good Review</span>
                <span class="sm:hidden">GR</span>
              </span>
            </router-link>
            
            <!-- Nav Items -->
            <div class="app-nav__items flex items-center gap-1 sm:gap-2 flex-shrink-0">
              <router-link 
                to="/"
                :class="[
                  'px-2 sm:px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5',
                  $route.name === 'Home' 
                    ? (hasPhotoBg ? 'bg-white/[0.22] text-white ring-1 ring-white/35 backdrop-blur-sm' : 'bg-white/85 text-brand-600 shadow-sm ring-1 ring-slate-900/5')
                    : (hasPhotoBg ? 'text-white/85 hover:text-white hover:bg-white/15 drop-shadow' : 'text-slate-600 hover:text-slate-900 hover:bg-white/50')
                ]"
              >
                <Layout :size="16" :stroke-width="2.5" />
                <span class="hidden md:inline">{{ t('app.nav.guide') }}</span>
              </router-link>
              <router-link 
                to="/import"
                :class="[
                  'px-2 sm:px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5',
                  $route.name === 'Import' 
                    ? (hasPhotoBg ? 'bg-white/[0.22] text-white ring-1 ring-white/35 backdrop-blur-sm' : 'bg-white/85 text-brand-600 shadow-sm ring-1 ring-slate-900/5')
                    : (hasPhotoBg ? 'text-white/85 hover:text-white hover:bg-white/15 drop-shadow' : 'text-slate-600 hover:text-slate-900 hover:bg-white/50')
                ]"
              >
                <Import :size="16" :stroke-width="2.5" />
                <span class="hidden md:inline">{{ t('app.nav.import') }}</span>
              </router-link>
              <router-link 
                to="/dashboard"
                :class="[
                  'px-2 sm:px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 relative',
                  $route.name === 'Dashboard' 
                    ? (hasPhotoBg ? 'bg-white/[0.22] text-white ring-1 ring-white/35 backdrop-blur-sm' : 'bg-white/85 text-brand-600 shadow-sm ring-1 ring-slate-900/5')
                    : (hasPhotoBg ? 'text-white/85 hover:text-white hover:bg-white/15 drop-shadow' : 'text-slate-600 hover:text-slate-900 hover:bg-white/50')
                ]"
              >
                <BookMarked :size="16" :stroke-width="2.5" />
                <span class="hidden md:inline">{{ t('app.nav.banks') }}</span>
                <span v-if="bankStore.banks.value.length > 0" class="absolute -top-1 -right-1 flex h-2 w-2 sm:h-auto sm:w-auto">
                  <span class="relative inline-flex rounded-full h-2 w-2 bg-brand-500 text-white sm:min-w-[18px] sm:px-1.5 sm:py-0.5 sm:text-[10px] sm:leading-none sm:font-bold sm:h-auto sm:w-auto justify-center items-center shadow-sm ring-1 ring-white/40">
                    <span class="hidden sm:inline">{{ bankStore.banks.value.length }}</span>
                  </span>
                </span>
              </router-link>

              <div :class="[
                'w-px h-4 sm:h-5 mx-0.5 sm:mx-1',
                hasPhotoBg ? 'bg-white/30' : 'bg-slate-300/60'
              ]" />

              <button
                type="button"
                @click="toggleLanguage"
                :class="[
                  'p-1.5 sm:p-2 rounded-xl transition-all',
                  hasPhotoBg ? 'hover:bg-white/20 text-white/90 hover:text-white drop-shadow' : 'hover:bg-white/50 text-slate-500 hover:text-brand-600'
                ]"
              >
                <Languages :size="18" :stroke-width="2.5" />
              </button>

              <!-- GitHub Button -->
              <button
                type="button"
                @click="showGithubModal = true"
                :class="[
                  'p-1.5 sm:p-2 rounded-xl transition-all',
                  hasPhotoBg ? 'hover:bg-white/20 text-white/90 hover:text-white drop-shadow' : 'hover:bg-white/50 text-slate-500 hover:text-slate-800'
                ]"
                :title="t('app.nav.githubTitle')"
              >
                <Github :size="18" :stroke-width="2.5" />
              </button>

              <!-- Settings Button
                   (no `relative` here on purpose: the dropdown is positioned against the
                    sticky <nav> itself, so `top-full mt-3` = 12px below the nav's bottom edge,
                    same as the module gaps, and its right edge lines up with the nav) -->
              <div>
                <button
                  ref="settingsBtnRef"
                  type="button"
                  @click.stop="showSettingsDropdown = !showSettingsDropdown"
                  :class="[
                    'p-1.5 sm:p-2 rounded-xl transition-all',
                    hasPhotoBg ? 'hover:bg-white/20 text-white/90 hover:text-white drop-shadow' : 'hover:bg-white/40 text-slate-500 hover:text-slate-800'
                  ]"
                  :title="t('app.settings.title')"
                >
                  <Settings :size="18" :stroke-width="2.5" />
                </button>

                <!-- Settings Dropdown — macOS Tahoe "Control Center" style.
                     No container panel: a transparent layout wrapper, every module is its own LiquidGlass. -->
                <Transition :css="false" @enter="onSettingsEnter" @leave="onSettingsLeave">
                <div
                  v-if="showSettingsDropdown"
                  ref="settingsDropdownRef"
                  class="settings-dropdown cc-layout absolute left-0 right-0 sm:left-auto top-full mt-2 sm:w-[348px] z-[60]"
                  @click.stop
                >
                  <div class="grid grid-cols-4 gap-2.5 text-white select-none">

                    <!-- Left column: pill toggles -->
                    <div class="col-span-2 row-span-3 flex flex-col gap-2.5">
                      <!-- Language -->
                      <LiquidGlass tag="button" type="button" radius="pill" v-bind="ccGlass" class="cc-glass cc-toggle"
                        :aria-pressed="language === 'cn'" @click="toggleLanguage">
                        <span :class="['cc-icon-circle', language === 'cn' ? 'is-on' : '']"><Languages :size="17" :stroke-width="2.4" /></span>
                        <span class="min-w-0 text-left">
                          <span class="cc-title">{{ t('app.settings.language') }}</span>
                          <span class="cc-sub">{{ language === 'cn' ? '简体中文' : 'English' }}</span>
                        </span>
                      </LiquidGlass>
                      <!-- 小巧思 -->
                      <LiquidGlass tag="button" type="button" radius="pill" v-bind="ccGlass" class="cc-glass cc-toggle"
                        :disabled="!hasPhotoBg" :aria-pressed="smartBlurEnabled" :title="t('app.settings.smartBlurDesc')"
                        @click="smartBlurEnabled = !smartBlurEnabled; handleSmartBlurToggle()">
                        <span :class="['cc-icon-circle', smartBlurEnabled ? 'is-on' : '']"><Sparkles :size="17" :stroke-width="2.4" /></span>
                        <span class="min-w-0 text-left">
                          <span class="cc-title">{{ t('app.settings.smartBlur') }}</span>
                          <span class="cc-sub">{{ smartBlurEnabled ? t('app.settings.on') : t('app.settings.off') }}</span>
                        </span>
                      </LiquidGlass>
                      <!-- Upload custom background -->
                      <LiquidGlass tag="label" radius="pill" v-bind="ccGlass" class="cc-glass cc-toggle cursor-pointer" :title="t('app.settings.uploadImageDesc')">
                        <input ref="fileInput" type="file" accept="image/*" @change="handleImageUpload" class="sr-only" />
                        <span :class="['cc-icon-circle', backgroundImage ? 'is-on' : '']"><ImageIcon :size="17" :stroke-width="2.4" /></span>
                        <span class="min-w-0 text-left">
                          <span class="cc-title">{{ t('app.settings.uploadShort') }}</span>
                          <span class="cc-sub">{{ backgroundImage ? t('app.settings.customImage') : t('app.settings.uploadImageDesc') }}</span>
                        </span>
                      </LiquidGlass>
                    </div>

                    <!-- Right: wallpaper tile (like the Now Playing module) -->
                    <LiquidGlass :radius="30" v-bind="ccGlass" class="cc-glass col-span-2 row-span-2 p-3 flex flex-col justify-between">
                      <div class="flex items-start gap-2">
                        <div
                          class="w-11 h-11 rounded-xl bg-cover bg-center ring-1 ring-white/30 shrink-0 shadow-md"
                          :style='activeBackground ? { backgroundImage: activeBackgroundCss } : { background: "#F4F1EC" }'
                        />
                      </div>
                      <div class="min-w-0">
                        <div class="cc-title">{{ t('app.settings.wallpaper') }}</div>
                        <div class="cc-sub" :title="currentWallpaper?.title">
                          {{ backgroundImage ? t('app.settings.customImage') : (currentWallpaper ? currentWallpaper.author : '—') }}
                        </div>
                      </div>
                      <div class="flex items-center justify-around text-white/90">
                        <button v-if="backgroundImage" type="button" class="cc-mini" @click="removeBackgroundImage" :title="t('app.settings.removeImage')">
                          <Trash2 :size="17" :stroke-width="2.4" />
                        </button>
                        <button type="button" class="cc-mini" :disabled="!!backgroundImage" @click="shuffleWallpaper" :title="t('app.settings.shuffleWallpaper')">
                          <Shuffle :size="19" :stroke-width="2.4" />
                        </button>
                      </div>
                    </LiquidGlass>

                    <!-- Right: two circular buttons -->
                    <LiquidGlass tag="button" type="button" radius="pill" v-bind="ccGlass" class="cc-glass cc-circle" @click="resetBackground" :title="t('app.settings.resetBackground')">
                      <RotateCcw :size="20" :stroke-width="2.3" />
                    </LiquidGlass>
                    <LiquidGlass tag="button" type="button" radius="pill" v-bind="ccGlass" class="cc-glass cc-circle" @click="showGithubModal = true; showSettingsDropdown = false" :title="t('app.nav.githubTitle')">
                      <Github :size="20" :stroke-width="2.3" />
                    </LiquidGlass>

                    <!-- Blur slider module (full width, icon at both ends) -->
                    <LiquidGlass :radius="28" v-bind="ccGlass" class="cc-glass col-span-4 px-4 pt-3 pb-3.5">
                      <div class="flex items-center justify-between mb-2.5">
                        <span class="cc-title">{{ t('app.settings.glassBlur') }}</span>
                        <span class="text-[11px] text-white/70 tabular-nums">{{ Math.round(computedBlurValue) }}px</span>
                      </div>
                      <div v-if="!smartBlurEnabled || !hasPhotoBg" class="flex items-center gap-3">
                        <Droplet :size="15" class="text-white/80 shrink-0" />
                        <input
                          type="range" min="0" max="100"
                          :value="glassBlurIntensity"
                          @input="handleBlurChange"
                          class="cc-slider flex-1"
                          :style="{ '--val': `${glassBlurIntensity}%` }"
                          :aria-label="t('app.settings.blurIntensity')"
                        />
                        <Droplets :size="18" class="text-white shrink-0" />
                      </div>
                      <template v-else>
                        <div class="flex items-center gap-3">
                          <Sparkles :size="15" class="text-white/80 shrink-0" />
                          <div class="cc-track flex-1">
                            <div class="cc-track-fill" :style="{ width: quizTotalCount > 0 ? `${(quizCorrectCount / quizTotalCount) * 100}%` : '0%' }" />
                          </div>
                          <span class="text-[11px] text-white/80 tabular-nums shrink-0">{{ quizCorrectCount }}/{{ quizTotalCount }}</span>
                        </div>
                        <div class="text-[11px] text-white/70 mt-1.5">{{ t('app.settings.smartBlurDesc') }}</div>
                      </template>
                    </LiquidGlass>

                    <!-- Theme colours: preset swatches + custom pickers -->
                    <LiquidGlass :radius="28" v-bind="ccGlass" class="cc-glass col-span-4 px-4 pt-3 pb-3.5">
                      <div class="flex items-center justify-between mb-2.5 gap-2">
                        <span class="cc-title">{{ t('app.settings.theme') }}</span>
                        <span class="cc-sub text-right">{{ currentThemeName }}</span>
                      </div>
                      <div class="flex items-center justify-between gap-1" role="radiogroup" :aria-label="t('app.settings.theme')">
                        <button
                          v-for="p in themePresets"
                          :key="p.id"
                          type="button"
                          role="radio"
                          :aria-checked="theme.preset === p.id"
                          :title="p.name[language]"
                          :class="['cc-swatch', theme.preset === p.id ? 'is-active' : '']"
                          :style="{ '--sw-a': p.primary, '--sw-b': p.accent }"
                          @click="selectPreset(p.id)"
                        />
                        <button
                          type="button"
                          role="radio"
                          :aria-checked="isCustomTheme"
                          :title="t('app.settings.themeCustom')"
                          :class="['cc-swatch cc-swatch--custom', isCustomTheme ? 'is-active' : '']"
                          :style="isCustomTheme ? { '--sw-a': theme.primary, '--sw-b': theme.accent } : {}"
                          @click="enterCustomTheme"
                        >
                          <Pipette v-if="!isCustomTheme" :size="14" :stroke-width="2.4" />
                        </button>
                      </div>
                      <div v-if="isCustomTheme" class="grid grid-cols-2 gap-2 mt-3">
                        <label class="cc-color">
                          <input type="color" :value="theme.primary.toLowerCase()" @input="onCustomColor('primary', $event)" :aria-label="t('app.settings.primaryColor')" />
                          <span class="min-w-0">
                            <span class="cc-title !text-[12px]">{{ t('app.settings.primaryColor') }}</span>
                            <span class="cc-sub font-mono">{{ theme.primary }}</span>
                          </span>
                        </label>
                        <label class="cc-color">
                          <input type="color" :value="theme.accent.toLowerCase()" @input="onCustomColor('accent', $event)" :aria-label="t('app.settings.accentColor')" />
                          <span class="min-w-0">
                            <span class="cc-title !text-[12px]">{{ t('app.settings.accentColor') }}</span>
                            <span class="cc-sub font-mono">{{ theme.accent }}</span>
                          </span>
                        </label>
                      </div>
                    </LiquidGlass>

                    <!-- Bottom pill (like 「编辑控制…」) -->
                    <div class="col-span-4 flex justify-center pt-1">
                      <LiquidGlass tag="button" type="button" radius="pill" v-bind="ccGlass" :bezel="12" class="cc-glass cc-pill" @click="openAIModal">
                        <Bot :size="14" :stroke-width="2.4" />
                        <span>{{ t('app.settings.configureAI') }}…</span>
                      </LiquidGlass>
                    </div>
                  </div>
                </div>
                </Transition>
              </div>
            </div>
          </div>
        </div>
      </LiquidGlass>

      <!-- Main Content -->
      <main ref="mainRef" :class="[
        'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 animate-glass-in pb-24 sm:pb-10 relative z-10',
        hasPhotoBg ? 'custom-bg-text' : '', showSettingsDropdown ? 'main--settings-open' : ''
      ]">
        <router-view />
      </main>
    </div>

    <!-- GitHub Star Modal -->
    <Teleport to="body">
      <div 
        v-if="showGithubModal" 
        class="mobile-modal-overlay fixed top-0 left-0 w-screen h-screen z-[9999] flex items-center justify-center p-4" 
        @click="showGithubModal = false"
      >
        <div
          :class="['absolute inset-0 transition-opacity', hasPhotoBg ? 'bg-slate-950/30' : 'bg-slate-900/[0.18]']"
          aria-hidden="true"
        ></div>
        <LiquidGlass
          :radius="32"
          :thickness="80"
          :bezel="26"
          :blur="1.1"
          :specular-opacity="0.78"
          :specular-saturation="5.5"
          :tint="hasPhotoBg ? 'rgba(14, 18, 28, 0.58)' : 'rgba(255, 255, 255, 0.68)'"
          :class="[hasPhotoBg ? 'lg-modal-dark text-white' : 'lg-modal-light text-slate-800', 'mobile-modal lg-keep-tint p-6 sm:p-8 max-w-md w-full relative animate-glass-in']"
          @click.stop
        >
          <!-- Modal Header -->
          <div class="flex items-start justify-between mb-4 relative z-10">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-full bg-brand-500 flex items-center justify-center shrink-0 text-white shadow-lg shadow-brand-500/25 ring-1 ring-white/25">
                <Github :size="24" />
              </div>
              <h3 :class="['text-2xl font-bold leading-tight', hasPhotoBg ? 'text-white' : 'text-slate-800']">
                {{ t('app.github.title') }}
              </h3>
            </div>
            <button
              type="button"
              @click="showGithubModal = false"
              :class="[
                'mobile-touch-icon mobile-close p-2 rounded-full transition-colors',
                hasPhotoBg ? 'hover:bg-white/15 text-white/60 hover:text-white' : 'hover:bg-slate-900/5 text-slate-400 hover:text-slate-700'
              ]"
            >
              <X :size="22" />
            </button>
          </div>

          <p :class="['mb-6 font-medium leading-relaxed relative z-10', hasPhotoBg ? 'text-white/75' : 'text-slate-600']">
            {{ t('app.github.desc') }}
          </p>

          <!-- Buttons -->
          <div class="flex gap-3 relative z-10">
            <button 
              type="button"
              @click="showGithubModal = false"
              :class="[
                'flex-1 px-4 py-3 rounded-xl font-bold transition-colors',
                hasPhotoBg
                  ? 'bg-white/10 hover:bg-white/20 text-white/90 ring-1 ring-white/15'
                  : 'bg-slate-900/5 hover:bg-slate-900/10 text-slate-700'
              ]"
            >
              {{ t('app.github.later') }}
            </button>
            <a
              href="https://github.com/Xiehuang01/Good-Review-VueVersion"
              target="_blank"
              rel="noopener noreferrer"
              @click="showGithubModal = false"
              class="flex-1 px-4 py-3 rounded-xl bg-brand-500 hover:bg-brand-400 text-white font-bold shadow-lg shadow-brand-500/25 transition-all flex items-center justify-center gap-2"
            >
              <Github :size="18" />
              <span>{{ t('app.github.star') }}</span>
            </a>
          </div>
        </LiquidGlass>
      </div>
    </Teleport>

    <!-- AI Configuration Modal -->
    <Teleport to="body">
      <div 
        v-if="showAIModal" 
        class="mobile-modal-overlay fixed top-0 left-0 w-screen h-screen z-[9999] flex items-center justify-center p-4" 
        @click="showAIModal = false"
      >
        <div
          :class="['absolute inset-0 transition-opacity', hasPhotoBg ? 'bg-slate-950/30' : 'bg-slate-900/[0.18]']"
          aria-hidden="true"
        ></div>
        <LiquidGlass
          :radius="32"
          :thickness="80"
          :bezel="26"
          :blur="1.1"
          :specular-opacity="0.78"
          :specular-saturation="5.5"
          :tint="hasPhotoBg ? 'rgba(14, 18, 28, 0.58)' : 'rgba(255, 255, 255, 0.68)'"
          :class="[hasPhotoBg ? 'lg-modal-dark text-white' : 'lg-modal-light text-slate-800', 'mobile-modal lg-keep-tint p-6 sm:p-8 max-w-md w-full relative animate-glass-in']"
          @click.stop
        >
          <!-- Modal Header -->
          <div class="flex items-start justify-between mb-6 relative z-10">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-full bg-brand-500 flex items-center justify-center shrink-0 text-white shadow-lg shadow-brand-500/25 ring-1 ring-white/25">
                <Bot :size="24" />
              </div>
              <h3 :class="['text-2xl font-bold leading-tight', hasPhotoBg ? 'text-white' : 'text-slate-800']">
                {{ t('app.ai.title') }}
              </h3>
            </div>
            <button
              type="button"
              @click="showAIModal = false"
              :class="[
                'mobile-touch-icon mobile-close p-2 rounded-full transition-colors',
                hasPhotoBg ? 'hover:bg-white/15 text-white/60 hover:text-white' : 'hover:bg-slate-900/5 text-slate-400 hover:text-slate-700'
              ]"
            >
              <X :size="22" />
            </button>
          </div>

          <!-- AI Configuration Form -->
          <div class="space-y-4 relative z-10">
            <!-- Platform Selection -->
            <div>
              <label :class="['block text-sm font-bold mb-2', hasPhotoBg ? 'text-white/85' : 'text-slate-700']">
                {{ t('app.ai.platform') }}
              </label>
              <CustomSelect
                v-model="aiDraftConfig.platform"
                :options="platformOptions"
                :placeholder="t('app.ai.platform')"
              />
            </div>

            <!-- API Key Input -->
            <div>
              <label :class="['block text-sm font-bold mb-2', hasPhotoBg ? 'text-white/85' : 'text-slate-700']">
                {{ t('app.ai.apiKey') }}
              </label>
              <input 
                v-model="aiDraftConfig.apiKey"
                type="password"
                :placeholder="t('app.ai.apiKeyPlaceholder')"
                :class="[
                  'w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-400/50 transition-all',
                  hasPhotoBg
                    ? 'bg-white/10 border-white/20 text-white placeholder:text-white/45 focus:bg-white/15 focus:border-white/40'
                    : 'bg-white/75 border-slate-200/80 text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-brand-400 shadow-sm'
                ]"
              />
            </div>

            <!-- Model Selection -->
            <div>
              <label :class="['block text-sm font-bold mb-2', hasPhotoBg ? 'text-white/85' : 'text-slate-700']">
                {{ t('app.ai.model') }}
              </label>
              <CustomSelect
                v-model="aiDraftConfig.model"
                :options="modelOptions"
                :placeholder="t('app.ai.model')"
              />
            </div>

            <!-- Description -->
            <div
              :class="[
                'rounded-xl p-4 border',
                hasPhotoBg
                  ? 'bg-white/10 border-white/15'
                  : 'bg-brand-50/70 border-brand-200/60'
              ]"
            >
              <p :class="['text-sm mb-2 leading-relaxed', hasPhotoBg ? 'text-white/75' : 'text-brand-800/90']">
                {{ t('app.ai.description') }}
              </p>
              <a 
                :href="t('app.ai.registerLink')" 
                target="_blank" 
                rel="noopener noreferrer"
                :class="[
                  'text-sm underline font-semibold transition-colors break-all',
                  hasPhotoBg ? 'text-brand-300 hover:text-brand-200' : 'text-brand-600 hover:text-brand-800'
                ]"
              >
                {{ t('app.ai.registerLink') }}
              </a>
            </div>
          </div>

          <!-- Buttons -->
          <div class="flex gap-3 mt-6 relative z-10">
            <button 
              type="button"
              @click="showAIModal = false"
              :class="[
                'flex-1 px-4 py-3 rounded-xl font-bold transition-colors',
                hasPhotoBg
                  ? 'bg-white/10 hover:bg-white/20 text-white/90 ring-1 ring-white/15'
                  : 'bg-slate-900/5 hover:bg-slate-900/10 text-slate-700'
              ]"
            >
              {{ t('app.ai.cancel') }}
            </button>
            <button
              type="button"
              @click="saveAIConfig"
              class="flex-1 px-4 py-3 rounded-xl bg-brand-500 hover:bg-brand-400 text-white font-bold shadow-lg shadow-brand-500/25 transition-all"
            >
              {{ t('app.ai.save') }}
            </button>
          </div>
        </LiquidGlass>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, watchEffect, onMounted, onUnmounted, provide, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { Layout, Import, BookMarked, Sparkles, Languages, Github, X, Settings, RotateCcw, ImageIcon, Trash2, Bot, Shuffle, Droplet, Droplets, Pipette } from '@/components/icons'
import { provideLanguage } from './composables/useLanguage'
import { useBankStore } from './stores/bankStore'
import { aiService } from './services/aiService'
import CustomSelect from './components/CustomSelect.vue'
import { useTheme } from './composables/useTheme'
import { useAppearance } from './composables/useAppearance'
import LiquidGlass from './components/LiquidGlass.vue'
import { enterRise, leaveSink } from './utils/motion'
import { setGlassBlur } from './utils/liquidGlass'
import { WALLPAPERS, wallpaperCandidate, wallpaperBoot, wallpaperCss, preloadWallpaper, randomWallpaperIndex, MOBILE_WALLPAPER_QUERY, type WallpaperFormat } from './constants/wallpapers'

// Language context
const { language, setLanguage, t } = provideLanguage()

// Bank store
const bankStore = useBankStore()

// Route
const route = useRoute()

const mainRef = ref<HTMLElement | null>(null)

const onSettingsEnter = (el: Element, done: () => void) => {
  enterRise(el as HTMLElement, { y: 8, duration: 280 })
  done()
}
const onSettingsLeave = (el: Element, done: () => void) => {
  leaveSink(el as HTMLElement, 160).then(done)
}

watch(() => route.path, async () => {
  await nextTick()
  enterRise(mainRef.value, { y: 8, duration: 320 })
})

// 内部滚动容器引用
const scrollContainerRef = ref<HTMLElement | null>(null)

// 路由切换时重置内部滚动容器位置
watch(
  () => route.fullPath,
  () => {
    scrollContainerRef.value?.scrollTo({ top: 0 })
  }
)

// 随路由与语言实时同步浏览器标签页标题
watchEffect(() => {
  const appTitle = t('app.title')
  const titleKey = route.meta.titleKey
  if (!titleKey || route.name === 'Home') {
    document.title = appTitle
  } else {
    const pageTitle = t(titleKey)
    document.title = pageTitle && pageTitle !== titleKey ? `${pageTitle} - ${appTitle}` : appTitle
  }
})

// 判断是否在答题/考试页面（隐藏导航栏）
const isQuizRoute = computed(() => route.name === 'Quiz' || route.name === 'Exam')

// GitHub弹窗状态
const showGithubModal = ref(false)

// 站点 logo（public/images/logo，已裁掉透明边，80px=2x / 120px=3x）
const logoSrc = `${import.meta.env.BASE_URL}images/logo/logo-80.webp`
const logoSrc3x = `${import.meta.env.BASE_URL}images/logo/logo-120.webp`

// 主题配色（预设 + 自定义），选择会写入 localStorage，index.html 在首帧前应用
const { theme, isCustom: isCustomTheme, presets: themePresets, selectPreset, enterCustom: enterCustomTheme, setCustomColor, initTheme } = useTheme()
initTheme()
const currentThemeName = computed(() => {
  if (isCustomTheme.value) return t('app.settings.themeCustom')
  const p = themePresets.find((x) => x.id === theme.value.preset)
  return p ? p.name[language.value] : ''
})
const onCustomColor = (which: 'primary' | 'accent', e: Event) => {
  setCustomColor(which, (e.target as HTMLInputElement).value.toUpperCase())
}

// 设置下拉菜单状态与引用
const showSettingsDropdown = ref(false)
const settingsBtnRef = ref<HTMLElement | null>(null)
const settingsDropdownRef = ref<HTMLElement | null>(null)

// AI配置模态框状态
const showAIModal = ref(false)

// 背景图片状态
const backgroundImage = ref<string | null>(null)

// Control Center 模块统一的液态玻璃参数：低模糊、强边缘折射、浅色调，让背后的壁纸弯折清晰可见
const ccGlass = {
  thickness: 80,
  bezel: 24,
  ior: 3,
  scaleRatio: 1,
  blur: 0.6,
  specularOpacity: 0.8,
  specularSaturation: 6,
  tint: 'rgba(22, 26, 32, 0.30)',
} as const

// 默认随机壁纸（仅在未保存自定义背景时于 onMounted 中初始化并探测，避免多余请求）
const wallpaperIndex = ref<number | null>(null)
const wallpaperFailed = ref(false)
const currentWallpaper = computed(() =>
  wallpaperFailed.value || wallpaperIndex.value === null ? null : WALLPAPERS[wallpaperIndex.value] ?? null
)
const wallpaperSource = ref<string | null>(null)
const activeBackground = computed<string | null>(() =>
  backgroundImage.value || (currentWallpaper.value ? wallpaperSource.value : null)
)
const activeBackgroundCss = computed(() => activeBackground.value ? wallpaperCss(activeBackground.value) : '')
// 只要背后是照片（自定义或默认壁纸），就使用照片模式的文字/玻璃样式
const hasPhotoBg = computed(() => !!activeBackground.value || (!!currentWallpaper.value && wallpaperSource.value === null))
const { setHasPhotoBg } = useAppearance()
watchEffect(() => {
  setHasPhotoBg(hasPhotoBg.value)
})

let wallpaperRequestId = 0

const loadWallpaper = (index: number) => {
  const w = WALLPAPERS[index]
  if (!w) return
  const requestId = ++wallpaperRequestId
  const initial = wallpaperBoot()?.format ?? 'jpg'
  const formats: WallpaperFormat[] = initial === 'avif' ? ['avif', 'webp', 'jpg'] : initial === 'webp' ? ['webp', 'jpg'] : ['jpg']
  const img = new Image()
  img.decoding = 'async'
  let attempt = 0
  const start = () => {
    const url = wallpaperCandidate(w, formats[attempt])
    preloadWallpaper(url)
    img.onload = () => {
      if (requestId !== wallpaperRequestId) return
      wallpaperSource.value = url
      wallpaperIndex.value = index
      wallpaperFailed.value = false
      updateGlassBlur()
    }
    img.onerror = () => {
      if (requestId !== wallpaperRequestId) return
      if (attempt + 1 < formats.length) {
        attempt++
        const boot = wallpaperBoot()
        if (boot) boot.format = formats[attempt]
        start()
        return
      }
      // 图片加载失败时退回到纸色背景 + 光斑
      if (index === wallpaperIndex.value) {
        wallpaperFailed.value = true
        updateGlassBlur()
      }
    }
    img.src = url
  }
  start()
}

const ensureDefaultWallpaper = () => {
  const initial = wallpaperBoot()?.index
  const targetIndex = wallpaperIndex.value ?? initial ?? randomWallpaperIndex()
  wallpaperIndex.value = targetIndex
  loadWallpaper(targetIndex)
}

const shuffleWallpaper = () => {
  // 预加载完成后再切换，避免闪白
  loadWallpaper(randomWallpaperIndex(wallpaperIndex.value ?? -1))
}

const wallpaperMedia = window.matchMedia(MOBILE_WALLPAPER_QUERY)
const onWallpaperMediaChange = () => {
  if (!backgroundImage.value && wallpaperIndex.value !== null) loadWallpaper(wallpaperIndex.value)
}
onMounted(() => wallpaperMedia.addEventListener('change', onWallpaperMediaChange))
onUnmounted(() => wallpaperMedia.removeEventListener('change', onWallpaperMediaChange))

// 毛玻璃模糊程度状态 (0-100)
const glassBlurIntensity = ref<number>(50)

const parseBlurIntensity = (raw: string | null): number | null => {
  if (raw === null) return null
  const parsed = parseInt(raw, 10)
  if (!Number.isFinite(parsed)) return null
  return Math.min(100, Math.max(0, parsed))
}

// 小巧思功能状态
const smartBlurEnabled = ref<boolean>(false)
const quizCorrectCount = ref<number>(0)
const quizTotalCount = ref<number>(0)

// AI配置状态与弹窗草稿状态
interface AIConfigState {
  platform: string
  apiKey: string
  model: string
}

const DEFAULT_AI_MODEL = 'deepseek-ai/DeepSeek-V4-Flash'
const SUPPORTED_AI_MODELS = ['deepseek-ai/DeepSeek-V4-Flash', 'zai-org/GLM-5.3-Flash']

const createDefaultAIConfig = (): AIConfigState => ({
  platform: 'siliconflow',
  apiKey: '',
  model: DEFAULT_AI_MODEL
})

const aiConfig = ref<AIConfigState>(createDefaultAIConfig())
const aiDraftConfig = ref<AIConfigState>(createDefaultAIConfig())

// AI配置选项
const platformOptions = computed(() => [
  { value: 'siliconflow', label: t('app.ai.platformSiliconFlow') }
])

const modelOptions = [
  { value: 'deepseek-ai/DeepSeek-V4-Flash', label: 'DeepSeek V4 Flash' },
  { value: 'zai-org/GLM-5.3-Flash', label: 'GLM 5.3 Flash' }
]

// 文件输入引用
const fileInput = ref<HTMLInputElement | null>(null)

// 计算模糊值
const computedBlurValue = computed(() => {
  const minBlur = 4
  const maxBlur = 40
  
  if (smartBlurEnabled.value && hasPhotoBg.value) {
    // 小巧思模式：每答对一题就减少模糊度
    if (quizCorrectCount.value === 0 || quizTotalCount.value === 0) {
      // 还没答对任何题或没有题目，使用最大模糊度
      return maxBlur
    }
    
    // 根据当前题目总数计算每题的模糊度减少量
    const blurReductionPerCorrect = (maxBlur - minBlur) / quizTotalCount.value
    const currentBlur = maxBlur - (quizCorrectCount.value * blurReductionPerCorrect)
    
    // 确保模糊度不会低于最小值
    return Math.max(currentBlur, minBlur)
  } else {
    // 普通模式：使用用户设置的模糊度
    return minBlur + (glassBlurIntensity.value / 100) * (maxBlur - minBlur)
  }
})

// 切换语言
const toggleLanguage = () => {
  setLanguage(language.value === 'en' ? 'cn' : 'en')
}

// 重置背景色
const resetBackground = () => {
  backgroundImage.value = null
  try {
    localStorage.removeItem('background-image')
  } catch {
    /* ignore storage errors */
  }
  ensureDefaultWallpaper()
  updateGlassBlur()
  showSettingsDropdown.value = false
}

// 压缩图片函数（同时限制最大宽与高，并释放 ObjectURL）
const compressImage = (
  file: File,
  maxWidth: number = 1920,
  quality: number = 0.8,
  maxHeight: number = maxWidth
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file)
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()
    
    img.onload = () => {
      URL.revokeObjectURL(objectUrl)
      if (!ctx) {
        reject(new Error('Canvas 2D context unavailable'))
        return
      }

      // 计算新的尺寸，保持宽高比并同时限制最大宽高
      const scale = Math.min(1, maxWidth / img.width, maxHeight / img.height)
      const width = Math.max(1, Math.round(img.width * scale))
      const height = Math.max(1, Math.round(img.height * scale))
      
      canvas.width = width
      canvas.height = height
      
      // 绘制压缩后的图片
      ctx.drawImage(img, 0, 0, width, height)
      
      // 转换为base64，使用指定质量
      try {
        const compressedDataUrl = canvas.toDataURL('image/jpeg', quality)
        resolve(compressedDataUrl)
      } catch (err) {
        reject(err instanceof Error ? err : new Error('Image encoding failed'))
      }
    }
    
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl)
      reject(new Error('Image load failed'))
    }

    img.src = objectUrl
  })
}

const isQuotaExceededError = (error: unknown): boolean => {
  if (!(error instanceof DOMException)) return false
  return (
    error.name === 'QuotaExceededError' ||
    error.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    error.code === 22 ||
    error.code === 1014
  )
}

// 处理图片上传
const handleImageUpload = async (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  
  if (!file) return

  try {
    // 检查文件大小（10MB = 10 * 1024 * 1024 bytes）
    const maxSize = 10 * 1024 * 1024
    if (file.size > maxSize) {
      alert(t('app.settings.fileSizeError'))
      return
    }
    
    // 检查文件类型
    if (!file.type.startsWith('image/')) {
      alert(t('app.settings.fileTypeError'))
      return
    }
    
    // 压缩图片
    let finalDataUrl = await compressImage(file, 1920, 0.7, 1920)
    
    // 检查压缩后的大小（localStorage通常限制在5MB左右）
    const maxLocalStorageSize = 4 * 1024 * 1024 // 4MB安全限制
    if (finalDataUrl.length > maxLocalStorageSize) {
      // 如果还是太大，进一步压缩
      finalDataUrl = await compressImage(file, 1280, 0.5, 1280)
      
      if (finalDataUrl.length > maxLocalStorageSize) {
        alert(t('app.settings.imageTooLarge'))
        return
      }
    }

    // 先持久化再更新状态，避免存储配额超限时界面与本地存储不一致
    try {
      localStorage.setItem('background-image', finalDataUrl)
    } catch (storageError) {
      if (isQuotaExceededError(storageError)) {
        alert(t('app.settings.storageFullError'))
        return
      }
      throw storageError
    }

    backgroundImage.value = finalDataUrl
    updateGlassBlur()
    showSettingsDropdown.value = false
  } catch (error) {
    console.error('Error processing image:', error)
    const message = error instanceof Error ? error.message : String(error)
    alert(t('app.settings.processingError') + message)
  } finally {
    target.value = ''
  }
}

// 处理模糊度变化
const handleBlurChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const parsed = parseBlurIntensity(target.value)
  if (parsed === null) return
  glassBlurIntensity.value = parsed
  try {
    localStorage.setItem('glass-blur-intensity', String(parsed))
  } catch {
    /* ignore storage errors */
  }
  updateGlassBlur()
}

// 处理小巧思功能开关
const handleSmartBlurToggle = () => {
  try {
    localStorage.setItem('smart-blur-enabled', smartBlurEnabled.value.toString())
  } catch {
    /* ignore storage errors */
  }
  if (smartBlurEnabled.value) {
    // 启用小巧思时，重置答题统计
    quizCorrectCount.value = 0
    quizTotalCount.value = 0
  }
  updateGlassBlur()
}

// 更新答题统计（供其他组件调用）
const updateQuizStats = (correct: number, total: number) => {
  quizCorrectCount.value = correct
  quizTotalCount.value = total
  updateGlassBlur()
}

// 重置答题统计
const resetQuizStats = () => {
  quizCorrectCount.value = 0
  quizTotalCount.value = 0
  updateGlassBlur()
}

// 提供给子组件使用
provide('updateQuizStats', updateQuizStats)
provide('resetQuizStats', resetQuizStats)

// 更新CSS变量
const updateGlassBlur = () => {
  document.documentElement.style.setProperty('--glass-blur', `${computedBlurValue.value}px`)
  // 同步给 LiquidGlass 组件（Chromium 的 SVG 折射滤镜和降级模式都会跟随）
  setGlassBlur(computedBlurValue.value)
}

// 打开AI配置弹窗（使用独立草稿，取消不污染已保存配置）
const openAIModal = () => {
  aiDraftConfig.value = { ...aiConfig.value }
  showAIModal.value = true
  showSettingsDropdown.value = false
}

// 保存AI配置
const saveAIConfig = () => {
  try {
    const nextConfig: AIConfigState = { ...aiDraftConfig.value }
    localStorage.setItem('ai-config', JSON.stringify(nextConfig))
    aiConfig.value = nextConfig
    // 更新AI服务的配置
    aiService.updateConfig({ ...nextConfig })
    showAIModal.value = false
  } catch (error) {
    console.error('Failed to save AI config:', error)
    alert(t('app.ai.saveError'))
  }
}

// 加载AI配置
const loadAIConfig = () => {
  try {
    const saved = localStorage.getItem('ai-config')
    if (saved) {
      const parsed = JSON.parse(saved)
      if (parsed && typeof parsed === 'object') {
        aiConfig.value = {
          platform: typeof parsed.platform === 'string' ? parsed.platform : 'siliconflow',
          apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey : '',
          // Older saves may point at retired models (DeepSeek V3 / R1); move them to the new default
          model: typeof parsed.model === 'string' && SUPPORTED_AI_MODELS.includes(parsed.model) ? parsed.model : DEFAULT_AI_MODEL
        }
      }
    } else {
      aiConfig.value = createDefaultAIConfig()
    }
  } catch (error) {
    console.error('Failed to load AI config:', error)
  }
}

const removeBackgroundImage = () => {
  backgroundImage.value = null
  try {
    localStorage.removeItem('background-image')
  } catch {
    /* ignore storage errors */
  }
  ensureDefaultWallpaper()
  updateGlassBlur()
  showSettingsDropdown.value = false
  
  // 清空文件输入
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

// 点击外部关闭下拉菜单
const handleClickOutside = (event: MouseEvent) => {
  if (!showSettingsDropdown.value) return
  const target = event.target as Node | null
  if (!target) return
  const inButton = !!settingsBtnRef.value?.contains(target)
  const inDropdown = !!settingsDropdownRef.value?.contains(target)
  
  if (!inButton && !inDropdown) {
    showSettingsDropdown.value = false
  }
}

// Escape 键关闭弹窗和设置菜单
const handleKeydown = (event: KeyboardEvent) => {
  if (event.key !== 'Escape') return
  if (showGithubModal.value) showGithubModal.value = false
  if (showAIModal.value) showAIModal.value = false
  if (showSettingsDropdown.value) showSettingsDropdown.value = false
}

// 跨标签页同步 localStorage 变化
const handleStorageChange = (e: StorageEvent) => {
  if (e.key === 'background-image') {
    if (e.newValue) {
      backgroundImage.value = e.newValue
    } else {
      backgroundImage.value = null
      ensureDefaultWallpaper()
    }
    updateGlassBlur()
  }
  if (e.key === 'glass-blur-intensity') {
    const parsed = parseBlurIntensity(e.newValue)
    if (parsed !== null) {
      glassBlurIntensity.value = parsed
      updateGlassBlur()
    }
  }
  if (e.key === 'smart-blur-enabled') {
    if (e.newValue !== null) {
      smartBlurEnabled.value = e.newValue === 'true'
      updateGlassBlur()
    }
  }
  if (e.key === 'ai-config') {
    loadAIConfig()
    aiService.updateConfig({ ...aiConfig.value })
  }
}

// 组件挂载时加载保存的背景图片和模糊设置
onMounted(() => {
  let savedImage: string | null = null
  let savedBlurRaw: string | null = null
  let savedSmartBlur: string | null = null
  try {
    savedImage = localStorage.getItem('background-image')
    savedBlurRaw = localStorage.getItem('glass-blur-intensity')
    savedSmartBlur = localStorage.getItem('smart-blur-enabled')
  } catch {
    /* ignore storage errors */
  }
  
  if (savedImage) {
    backgroundImage.value = savedImage
  } else {
    // 仅在无自定义背景时初始化并探测默认壁纸，离线/失败时退回纸色背景
    ensureDefaultWallpaper()
  }
  
  // 加载保存的模糊设置（校验并限制在 0-100 范围内）
  const savedBlur = parseBlurIntensity(savedBlurRaw)
  if (savedBlur !== null) {
    glassBlurIntensity.value = savedBlur
  }
  
  // 加载小巧思设置
  if (savedSmartBlur !== null) {
    smartBlurEnabled.value = savedSmartBlur === 'true'
  }
  
  // 加载AI配置并同步到服务
  loadAIConfig()
  aiService.updateConfig({ ...aiConfig.value })
  
  // 初始化CSS变量
  updateGlassBlur()
  
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('keydown', handleKeydown)
  window.addEventListener('storage', handleStorageChange)
})

// 组件卸载时移除事件监听
onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('storage', handleStorageChange)
})
</script>