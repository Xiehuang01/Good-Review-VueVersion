<template>
  <!-- Empty Bank Guard -->
  <div v-if="questions.length === 0" class="max-w-2xl mx-auto min-h-[calc(100vh-140px)] flex flex-col items-center justify-center animate-fade-in p-4">
    <LiquidGlass
      :radius="40"
      :thickness="78"
      :bezel="28"
      :blur="0.55"
      :specular-opacity="0.76"
      :specular-saturation="5.5"
      :tint="hasPhotoBg ? 'rgba(15, 23, 42, 0.26)' : 'rgba(255, 255, 255, 0.45)'"
      class="w-full p-8 sm:p-12 text-center"
    >
      <div
        :class="[
          'mx-auto w-20 h-20 rounded-full bg-brand-500/90 text-white flex items-center justify-center mb-6 shadow-xl ring-4',
          hasPhotoBg ? 'ring-white/20' : 'ring-white/70'
        ]"
      >
        <LayoutDashboard :size="36" />
      </div>
      <h2 :class="['text-2xl sm:text-3xl font-black tracking-tight mb-3', hasPhotoBg ? 'text-white' : 'text-slate-800']">
        {{ t('quiz.emptyBankTitle') }}
      </h2>
      <p :class="['font-medium mb-8 text-base sm:text-lg leading-relaxed', hasPhotoBg ? 'text-white/80' : 'text-slate-600']">
        {{ t('quiz.emptyBankDesc') }}
      </p>
      <button
        @click="emit('exit')"
        class="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-brand-500 hover:bg-brand-400 text-white rounded-2xl font-bold text-lg shadow-lg shadow-brand-500/25 ring-1 ring-inset ring-white/20 transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
      >
        <ArrowLeft :size="20" :stroke-width="2.5" />
        <span>{{ t('quiz.backToBanks') }}</span>
      </button>
    </LiquidGlass>
  </div>

  <!-- Results Screen -->
  <div v-else-if="isFinished" class="max-w-2xl mx-auto min-h-[calc(100vh-140px)] flex flex-col items-center justify-center animate-fade-in p-4">
    <div v-if="isPerfect" class="fixed inset-0 pointer-events-none overflow-hidden z-0">
       <div
         v-for="item in confettiItems"
         :key="item.id"
         class="absolute animate-confetti text-4xl"
         :style="{
           left: item.left,
           animationDelay: item.delay,
           animationDuration: item.duration
         }"
       >
         {{ item.emoji }}
       </div>
    </div>

    <LiquidGlass
      :radius="44"
      :thickness="78"
      :bezel="28"
      :blur="0.55"
      :specular-opacity="0.76"
      :specular-saturation="5.5"
      :tint="hasPhotoBg ? 'rgba(15, 23, 42, 0.26)' : 'rgba(255, 255, 255, 0.45)'"
      class="quiz-result relative z-10 w-full p-8 sm:p-12 text-center"
    >

       <div :class="[
         'mx-auto w-24 h-24 rounded-full flex items-center justify-center mb-6 shadow-xl ring-4 backdrop-blur-md',
         hasPhotoBg ? 'ring-white/20' : 'ring-white/75',
         isPerfect ? 'bg-gradient-to-br from-accent-400 to-accent-500 text-white' : 'bg-brand-500 text-white'
       ]">
          <Trophy v-if="isPerfect" :size="46" class="animate-bounce" />
          <LayoutDashboard v-else :size="40" />
       </div>

       <h2 :class="['text-3xl sm:text-4xl font-black tracking-tight mb-2', hasPhotoBg ? 'text-white' : 'text-slate-800']">
         {{ resultsTitle }}
       </h2>
       <p :class="['font-medium mb-10 text-base sm:text-lg', hasPhotoBg ? 'text-white/80' : 'text-slate-600']">
         {{ resultsMessage }}
       </p>

       <div :class="['grid gap-4 mb-10', results.unanswered > 0 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2']">
          <div
            :class="[
              'quiz-stat p-6 rounded-3xl border flex flex-col items-center justify-center group hover:scale-[1.03] transition-transform backdrop-blur-md',
              hasPhotoBg ? 'bg-sage-500/20 border-sage-400/35' : 'bg-sage-50/85 border-sage-200/80'
            ]"
          >
             <div :class="['text-5xl font-black tabular-nums tracking-tight mb-2 group-hover:scale-105 transition-transform', hasPhotoBg ? 'text-white' : 'text-sage-600']">
               {{ results.correct }}
             </div>
             <div :class="['text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5', hasPhotoBg ? 'text-sage-200' : 'text-sage-700']">
               <CheckCircle :size="15" /> {{ t('quiz.results.statsCorrect') }}
             </div>
          </div>
          <div
            :class="[
              'quiz-stat p-6 rounded-3xl border flex flex-col items-center justify-center group hover:scale-[1.03] transition-transform backdrop-blur-md',
              hasPhotoBg ? 'bg-red-500/20 border-red-400/35' : 'bg-red-50/85 border-red-200/80'
            ]"
          >
             <div :class="['text-5xl font-black tabular-nums tracking-tight mb-2 group-hover:scale-105 transition-transform', hasPhotoBg ? 'text-white' : 'text-red-600']">
               {{ results.wrong }}
             </div>
             <div :class="['text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5', hasPhotoBg ? 'text-red-200' : 'text-red-700']">
               <XCircle :size="15" /> {{ t('quiz.results.statsWrong') }}
             </div>
          </div>
          <div
            v-if="results.unanswered > 0"
            :class="[
              'quiz-stat p-6 rounded-3xl border flex flex-col items-center justify-center group hover:scale-[1.03] transition-transform backdrop-blur-md',
              hasPhotoBg ? 'bg-white/[0.12] border-white/20' : 'bg-slate-100/75 border-slate-200/80'
            ]"
          >
             <div :class="['text-5xl font-black tabular-nums tracking-tight mb-2 group-hover:scale-105 transition-transform', hasPhotoBg ? 'text-white' : 'text-slate-700']">
               {{ results.unanswered }}
             </div>
             <div :class="['text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5', hasPhotoBg ? 'text-white/80' : 'text-slate-600']">
               <HelpCircle :size="15" /> {{ t('quiz.results.statsUnanswered') }}
             </div>
          </div>
       </div>

       <div class="space-y-3.5">
         <button
           v-if="results.wrong > 0"
           @click="handleRetryMistakes"
           class="w-full flex items-center justify-center gap-2.5 bg-brand-500 hover:bg-brand-400 text-white px-6 py-4 rounded-2xl font-bold text-lg shadow-lg shadow-brand-500/25 ring-1 ring-inset ring-white/20 transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
         >
           <RotateCcw :size="20" :stroke-width="2.5" />
           <span>{{ t('quiz.results.btnRetry') }}</span>
         </button>

         <button
           @click="emit('exit')"
           :class="[
             'w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl font-bold text-lg transition-all active:scale-[0.98]',
             isPerfect
               ? (hasPhotoBg ? 'bg-white/90 hover:bg-white text-slate-900 shadow-lg' : 'bg-slate-900 hover:bg-slate-800 text-white shadow-lg')
               : 'glass-button text-slate-700'
           ]"
         >
           <ArrowLeft :size="20" :stroke-width="2.5" />
           <span>{{ t('quiz.results.btnDashboard') }}</span>
         </button>
       </div>
    </LiquidGlass>
  </div>

  <!-- Quiz Question -->
  <div v-else-if="question" class="max-w-4xl mx-auto min-h-[calc(100vh-140px)] flex flex-col animate-fade-in pb-8">
    <!-- Header -->
    <div class="flex items-center justify-between mb-5">
      <LiquidGlass
        tag="button"
        type="button"
        radius="pill"
        :thickness="60"
        :bezel="16"
        :blur="0.45"
        :specular-opacity="0.75"
        :tint="hasPhotoBg ? 'rgba(15, 23, 42, 0.28)' : 'rgba(255, 255, 255, 0.55)'"
        :class="[
          'quiz-exit lg-keep-tint group inline-flex items-center gap-1.5 px-4 py-2 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]',
          hasPhotoBg ? 'text-white/95 hover:text-white' : 'text-slate-700 hover:text-brand-700'
        ]"
        @click="emit('exit')"
      >
        <ArrowLeft :size="18" :stroke-width="2.5" class="group-hover:-translate-x-0.5 transition-transform" />
        <span>{{ t('quiz.exit') }}</span>
      </LiquidGlass>

      <LiquidGlass
        radius="pill"
        :thickness="60"
        :bezel="16"
        :blur="0.45"
        :specular-opacity="0.75"
        :tint="hasPhotoBg ? 'rgba(15, 23, 42, 0.28)' : 'rgba(255, 255, 255, 0.55)'"
        :class="[
          'lg-keep-tint inline-flex items-center px-5 py-2 text-sm font-bold tabular-nums',
          hasPhotoBg ? 'text-white' : 'text-brand-700'
        ]"
      >
        <span>{{ currentIdx + 1 }}</span>
        <span :class="['mx-1.5 font-medium', hasPhotoBg ? 'text-white/50' : 'text-slate-400']">/</span>
        <span :class="hasPhotoBg ? 'text-white/80' : 'text-slate-600'">{{ total }}</span>
      </LiquidGlass>
    </div>

    <!-- Progress Bar -->
    <div
      :class="[
        'w-full h-2 rounded-full mb-7 overflow-hidden backdrop-blur-sm border',
        hasPhotoBg ? 'bg-white/20 border-white/15' : 'bg-slate-200/70 border-white/60'
      ]"
    >
      <div
        :class="[
          'h-full rounded-full transition-all duration-500 ease-out',
          hasPhotoBg ? 'bg-brand-400' : 'bg-brand-500'
        ]"
        :style="{ width: `${total > 0 ? ((currentIdx + 1) / total) * 100 : 0}%` }"
      />
    </div>

    <!-- Question Card -->
    <LiquidGlass
      :radius="40"
      :thickness="78"
      :bezel="28"
      :blur="0.85"
      :specular-opacity="0.76"
      :specular-saturation="5.5"
      :tint="hasPhotoBg ? 'rgba(15, 23, 42, 0.26)' : 'rgba(255, 255, 255, 0.45)'"
      class="quiz-card p-6 md:p-10 flex-1 flex flex-col relative overflow-hidden"
    >

      <div class="mb-8 relative z-10">
        <div class="flex items-center justify-between gap-4 mb-4">
          <span
            :class="[
              'inline-flex items-center text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider border backdrop-blur-md',
              hasPhotoBg
                ? 'bg-brand-500/25 text-brand-100 border-brand-300/30'
                : 'bg-brand-50/90 text-brand-700 border-brand-200/70'
            ]"
          >
            {{ isJudgment ? t('quiz.judgmentLabel') : question.type }}
          </span>
          <button
            @click="copyQuestion"
            :class="[
              'mobile-touch-icon quiz-copy flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border shadow-sm backdrop-blur-md transition-all active:scale-95',
              hasPhotoBg
                ? 'bg-white/[0.12] hover:bg-white/20 text-white/90 hover:text-white border-white/20'
                : 'bg-white/70 hover:bg-white/95 text-slate-600 hover:text-slate-900 border-slate-200/70'
            ]"
            :title="copyButtonText"
          >
            <Copy :size="14" />
            <span class="hidden sm:inline">{{ copyButtonText }}</span>
          </button>
        </div>
        <component :is="renderTitle(question.title)" />
        <div v-if="question.images && question.images.length > 0" class="mt-6 flex gap-4 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-brand-200">
          <img
            v-for="(img, i) in question.images"
            :key="i"
            :src="getImageUrl(img)"
            alt="Question attachment"
            :class="[
              'max-h-64 rounded-2xl border-2 shadow-lg hover:scale-[1.03] transition-transform cursor-pointer',
              hasPhotoBg ? 'border-white/25' : 'border-white/80'
            ]"
            @click="openImageModal(getImageUrl(img))"
          />
        </div>
      </div>

      <!-- Options / Input Area -->
      <div class="space-y-3.5 mb-8 relative z-10">
        <!-- Short Answer Input (Self-Evaluated, Separate from Fill-in-the-Blank) -->
        <div v-if="isShortAnswer" class="space-y-4">
          <textarea
            ref="textareaRef"
            :class="[
              'w-full p-5 sm:p-6 rounded-3xl border-2 outline-none focus:ring-0 backdrop-blur-md transition-all min-h-[160px] text-lg font-medium',
              revealed[currentIdx]
                ? selfEvaluations[currentIdx] === 'correct'
                  ? (hasPhotoBg ? 'border-sage-400/80 bg-sage-500/[0.22] text-white' : 'border-sage-400 bg-sage-50/80 text-sage-900')
                  : selfEvaluations[currentIdx] === 'wrong'
                    ? (hasPhotoBg ? 'border-red-400/80 bg-red-500/[0.22] text-white' : 'border-red-400 bg-red-50/80 text-red-900')
                    : (hasPhotoBg ? 'border-brand-400/60 bg-slate-950/30 text-white' : 'border-brand-300 bg-white/75 text-slate-800')
                : (hasPhotoBg
                    ? 'border-white/20 bg-slate-950/30 focus:bg-slate-950/45 focus:border-brand-400/75 text-white placeholder:text-white/50'
                    : 'border-slate-200/80 bg-white/65 focus:bg-white/90 focus:border-brand-400 text-slate-800 placeholder:text-slate-400')
            ]"
            :placeholder="t('quiz.shortAnswerPlaceholder')"
            :value="userAnswers[currentIdx]?.[0] || ''"
            @input="handleShortAnswerChange"
            :disabled="revealed[currentIdx]"
          />

          <button
            v-if="!revealed[currentIdx]"
            @click="revealShortAnswer"
            class="w-full sm:w-auto px-7 py-3.5 bg-brand-500 hover:bg-brand-400 text-white rounded-2xl font-bold shadow-lg shadow-brand-500/25 ring-1 ring-inset ring-white/20 transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] flex items-center justify-center gap-2 ml-auto"
          >
            <Eye :size="20" />
            <span>{{ t('quiz.revealReference') }}</span>
          </button>
        </div>

        <!-- Fill-in-the-Blank Input -->
        <div v-else-if="isFillBlank" class="space-y-4">
          <div v-if="currentBlankCount > 1" class="space-y-3">
            <div :class="['quiz-blank-heading text-sm font-medium mb-3 flex items-center justify-between', hasPhotoBg ? 'text-white/80' : 'text-slate-600']">
              <span>{{ t('quiz.blankPromptPrefix') }} {{ currentBlankCount }} {{ t('quiz.blankPromptSuffix') }}</span>
              <span :class="['text-xs flex items-center gap-1', hasPhotoBg ? 'text-white/60' : 'text-slate-400']">
                <span>↑↓</span>
                <span>{{ t('quiz.blankNavHint') }}</span>
              </span>
            </div>
            <div
              v-for="(_, index) in currentBlankCount"
              :key="index"
              class="flex items-center gap-3"
            >
              <span :class="['text-sm font-bold w-8 tabular-nums', hasPhotoBg ? 'text-white/75' : 'text-slate-500']">{{ index + 1 }}.</span>
              <input
                :ref="(el) => setBlankInputRef(index, el)"
                :class="[
                  'quiz-blank-input flex-1 p-4 rounded-2xl border-2 outline-none focus:ring-0 backdrop-blur-md transition-all text-lg font-medium',
                  revealed[currentIdx]
                    ? isBlankCorrect(index)
                      ? (hasPhotoBg ? 'border-sage-400/80 bg-sage-500/[0.22] text-white' : 'border-sage-400 bg-sage-50/80 text-sage-900')
                      : (hasPhotoBg ? 'border-red-400/80 bg-red-500/[0.22] text-white' : 'border-red-400 bg-red-50/80 text-red-900')
                    : (hasPhotoBg
                        ? 'border-white/20 bg-slate-950/30 focus:bg-slate-950/45 focus:border-brand-400/75 text-white placeholder:text-white/50'
                        : 'border-slate-200/80 bg-white/65 focus:bg-white/90 focus:border-brand-400 text-slate-800 placeholder:text-slate-400')
                ]"
                :placeholder="`${t('quiz.blankPlaceholderPrefix')} ${index + 1}`"
                :value="userAnswers[currentIdx]?.[index] || ''"
                @input="handleBlankChange(index, $event)"
                @keydown="handleBlankKeyDown(index, $event)"
                :disabled="isCurrentLocked"
              />
            </div>
          </div>

          <textarea
            v-else
            ref="textareaRef"
            :class="[
              'w-full p-5 sm:p-6 rounded-3xl border-2 outline-none focus:ring-0 backdrop-blur-md transition-all min-h-[160px] text-lg font-medium',
              revealed[currentIdx]
                ? isCurrentCorrect
                  ? (hasPhotoBg ? 'border-sage-400/80 bg-sage-500/[0.22] text-white' : 'border-sage-400 bg-sage-50/80 text-sage-900')
                  : (hasPhotoBg ? 'border-red-400/80 bg-red-500/[0.22] text-white' : 'border-red-400 bg-red-50/80 text-red-900')
                : (hasPhotoBg
                    ? 'border-white/20 bg-slate-950/30 focus:bg-slate-950/45 focus:border-brand-400/75 text-white placeholder:text-white/50'
                    : 'border-slate-200/80 bg-white/65 focus:bg-white/90 focus:border-brand-400 text-slate-800 placeholder:text-slate-400')
            ]"
            :placeholder="t('quiz.typePlaceholder')"
            :value="userAnswers[currentIdx]?.[0] || ''"
            @input="handleTextChange"
            @keydown="handleTextKeyDown"
            :disabled="isCurrentLocked"
          />

          <button
            v-if="!revealed[currentIdx] && !isCurrentLocked"
            @click="submitFillBlank"
            :disabled="!hasValidAnswers()"
            class="w-full sm:w-auto px-7 py-3.5 bg-brand-500 hover:bg-brand-400 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-2xl font-bold shadow-lg shadow-brand-500/25 ring-1 ring-inset ring-white/20 transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] flex items-center justify-center gap-2 ml-auto"
          >
            <CheckSquare :size="20" />
            <span>{{ t('quiz.check') }}</span>
          </button>
        </div>

        <!-- Single / Multi / Judgment Options -->
        <template v-else>
          <div
            v-for="(opt, i) in question.options"
            :key="`${currentIdx}-${i}`"
            @click="handleSelect(opt.text)"
            :class="[getOptionClasses(opt), 'quiz-option']"
          >
            <div :class="getMarkerClasses(opt)">
              <div
                v-if="(revealed[currentIdx] && isActualCorrectOption(opt)) || isSelectedOption(opt)"
                :class="['w-2.5 h-2.5 bg-white', isMultiSelect ? 'rounded-[2px]' : 'rounded-full']"
              />
            </div>
            <div :class="getTextClasses(opt)">
               <span v-if="!isJudgment" class="mr-3 opacity-60 font-black">{{ opt.label }}.</span>
               {{ getOptionText(opt) }}
            </div>
          </div>

          <div v-if="isMultiSelect && !revealed[currentIdx] && !isCurrentLocked" class="pt-2 flex justify-end">
            <button
              @click="submitMultiSelect"
              :disabled="(userAnswers[currentIdx] || []).length === 0"
              class="w-full sm:w-auto px-7 py-3.5 bg-brand-500 hover:bg-brand-400 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-2xl font-bold shadow-lg shadow-brand-500/25 ring-1 ring-inset ring-white/20 transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <CheckSquare :size="20" />
              <span>{{ t('quiz.submitMulti') }}</span>
            </button>
          </div>
        </template>
      </div>

      <!-- Feedback Area: Short Answer (Reference + Self-Evaluation) -->
      <div
        v-if="revealed[currentIdx] && isShortAnswer"
        :class="[
          'quiz-feedback mt-auto mb-6 p-5 sm:p-6 rounded-3xl border flex flex-col items-start relative z-10 animate-scale-in backdrop-blur-md space-y-4',
          selfEvaluations[currentIdx] === 'correct'
            ? (hasPhotoBg ? 'bg-sage-500/20 border-sage-400/40 text-white' : 'bg-sage-50/75 border-sage-200/80 text-sage-900')
            : selfEvaluations[currentIdx] === 'wrong'
              ? (hasPhotoBg ? 'bg-red-500/20 border-red-400/40 text-white' : 'bg-red-50/75 border-red-200/80 text-red-900')
              : (hasPhotoBg ? 'bg-white/10 border-white/20 text-white' : 'bg-brand-50/60 border-brand-200/70 text-slate-800')
        ]"
      >
        <div v-if="question.correctAnswer && question.correctAnswer.length > 0" class="w-full">
          <span class="block mb-2 font-bold opacity-85 text-xs uppercase tracking-wider">
            {{ t('quiz.referenceAnswer') }}
          </span>
          <div
            :class="[
              'w-full rounded-2xl border p-4 text-base sm:text-lg font-medium shadow-sm overflow-x-auto',
              hasPhotoBg
                ? 'bg-slate-950/[0.38] border-white/[0.18] text-white/95'
                : 'bg-white/80 border-slate-200/70 text-slate-800'
            ]"
          >
            <div v-for="(ans, idx) in question.correctAnswer" :key="idx" class="mb-2 last:mb-0">
              <div
                v-if="isHtml(ans)"
                :class="[
                  'font-mono p-2.5 rounded-xl border',
                  hasPhotoBg ? 'bg-white/10 text-sage-200 border-white/15' : 'bg-sage-50 text-sage-700 border-sage-200'
                ]"
              >
                {{ ans }}
              </div>
              <pre v-else class="whitespace-pre-wrap font-sans leading-relaxed">{{ ans }}</pre>
            </div>
          </div>
        </div>

        <div v-if="question.explanation" class="w-full">
          <span class="block mb-2 font-bold opacity-85 text-xs uppercase tracking-wider">
            {{ t('quiz.explanation') }}
          </span>
          <div
            :class="[
              'w-full rounded-2xl border p-4 text-sm sm:text-base leading-relaxed whitespace-pre-wrap',
              hasPhotoBg
                ? 'bg-slate-950/[0.38] border-white/[0.18] text-white/95'
                : 'bg-white/80 border-slate-200/70 text-slate-800'
            ]"
          >
            {{ question.explanation }}
          </div>
        </div>

        <div
          :class="[
            'w-full pt-3 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3',
            hasPhotoBg ? 'border-white/15' : 'border-slate-200/70'
          ]"
        >
          <span class="text-sm font-bold opacity-90">{{ t('quiz.selfEvalPrompt') }}</span>
          <div class="quiz-self-eval flex items-center gap-2.5">
            <button
              @click="setSelfEvaluation('correct')"
              :class="[
                'flex-1 sm:flex-initial px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 border active:scale-95',
                selfEvaluations[currentIdx] === 'correct'
                  ? 'bg-sage-600 text-white border-sage-500 shadow-md'
                  : (hasPhotoBg
                      ? 'bg-white/[0.12] hover:bg-sage-500/30 text-white border-white/20 hover:border-sage-400/50'
                      : 'bg-white/80 hover:bg-sage-50 text-sage-700 border-sage-300/70')
              ]"
            >
              <CheckCircle :size="17" />
              <span>{{ t('quiz.selfEvalCorrect') }}</span>
            </button>
            <button
              @click="setSelfEvaluation('wrong')"
              :class="[
                'flex-1 sm:flex-initial px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 border active:scale-95',
                selfEvaluations[currentIdx] === 'wrong'
                  ? 'bg-red-600 text-white border-red-500 shadow-md'
                  : (hasPhotoBg
                      ? 'bg-white/[0.12] hover:bg-red-500/30 text-white border-white/20 hover:border-red-400/50'
                      : 'bg-white/80 hover:bg-red-50 text-red-700 border-red-300/70')
              ]"
            >
              <XCircle :size="17" />
              <span>{{ t('quiz.selfEvalWrong') }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Feedback Area: Standard Auto-Graded Questions -->
      <div
        v-else-if="revealed[currentIdx]"
        :class="[
          'quiz-feedback mt-auto mb-6 p-5 sm:p-6 rounded-3xl border flex flex-col items-start relative z-10 animate-scale-in backdrop-blur-md space-y-4',
          isCurrentUngradable
            ? (hasPhotoBg ? 'bg-white/10 border-white/20 text-white' : 'bg-slate-100/70 border-slate-200/80 text-slate-800')
            : isCurrentCorrect
              ? (hasPhotoBg ? 'bg-sage-500/20 border-sage-400/40 text-white' : 'bg-sage-50/75 border-sage-200/80 text-sage-900')
              : (hasPhotoBg ? 'bg-red-500/20 border-red-400/40 text-white' : 'bg-red-50/75 border-red-200/80 text-red-900')
        ]"
      >
          <div v-if="!isCurrentUngradable" class="flex items-center gap-3">
              <div
                :class="[
                  'p-2 rounded-full shrink-0 shadow-sm',
                  isCurrentCorrect
                    ? (hasPhotoBg ? 'bg-sage-500/30 text-sage-200 ring-1 ring-sage-400/40' : 'bg-sage-200/80 text-sage-700')
                    : (hasPhotoBg ? 'bg-red-500/30 text-red-200 ring-1 ring-red-400/40' : 'bg-red-200/80 text-red-700')
                ]"
              >
                <CheckCircle v-if="isCurrentCorrect" :size="24"/>
                <XCircle v-else :size="24"/>
              </div>
              <div class="font-bold text-xl">
                {{ isCurrentCorrect ? t('quiz.correct') : t('quiz.incorrect') }}
              </div>
          </div>

          <div v-if="!isCurrentCorrect && !isCurrentUngradable" class="w-full">
              <span class="block mb-2 font-bold opacity-85 text-xs uppercase tracking-wider">{{ t('quiz.correctAnswer') }}</span>
              <div
                :class="[
                  'w-full rounded-2xl border p-4 text-lg font-bold shadow-sm overflow-x-auto',
                  hasPhotoBg
                    ? 'bg-slate-950/[0.38] border-white/[0.18] text-white/95'
                    : 'bg-white/80 border-slate-200/70 text-slate-800'
                ]"
              >
                <div v-for="(ans, idx) in question.correctAnswer" :key="idx" class="mb-2 last:mb-0">
                    <div
                      v-if="isHtml(ans)"
                      :class="[
                        'font-mono p-2.5 rounded-xl border',
                        hasPhotoBg ? 'bg-white/10 text-sage-200 border-white/15' : 'bg-sage-50 text-sage-700 border-sage-200'
                      ]"
                    >
                      {{ ans }}
                    </div>
                    <pre v-else class="whitespace-pre-wrap font-mono">{{ formatAnswerDisplay(ans) }}</pre>
                </div>
              </div>
          </div>

          <div v-if="question.explanation" class="w-full">
              <span class="block mb-2 font-bold opacity-85 text-xs uppercase tracking-wider">{{ t('quiz.explanation') }}</span>
              <div
                :class="[
                  'w-full rounded-2xl border p-4 text-sm sm:text-base leading-relaxed whitespace-pre-wrap',
                  hasPhotoBg
                    ? 'bg-slate-950/[0.38] border-white/[0.18] text-white/95'
                    : 'bg-white/80 border-slate-200/70 text-slate-800'
                ]"
              >
                {{ question.explanation }}
              </div>
          </div>
      </div>

      <!-- Controls -->
      <div
        :class="[
          'quiz-controls mt-auto pt-6 border-t flex items-center justify-between gap-3 relative z-10',
          hasPhotoBg ? 'border-white/20' : 'border-slate-200/70'
        ]"
      >
         <div class="flex items-center gap-2 sm:gap-3">
           <button
              @click="prevQuestion"
              :disabled="currentIdx === 0"
              class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl glass-button flex items-center justify-center disabled:opacity-35 disabled:cursor-not-allowed text-slate-700 transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
              :title="t('quiz.prev')"
           >
              <ChevronLeft :size="22" :stroke-width="2.75" />
           </button>
           <button
              @click="toggleReveal"
              class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl glass-button flex items-center justify-center text-brand-600 hover:text-brand-700 transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
              :title="revealed[currentIdx] ? t('quiz.hide') : t('quiz.show')"
           >
              <EyeOff v-if="revealed[currentIdx]" :size="21" :stroke-width="2.4" />
              <Eye v-else :size="21" :stroke-width="2.4" />
           </button>
           <button
              @click="askAI"
              :disabled="aiLoading"
              :class="[
                'h-12 sm:h-14 rounded-2xl glass-button text-accent-600 hover:text-accent-700 transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2',
                aiLoading ? 'px-3.5 sm:px-4' : 'w-12 sm:w-14'
              ]"
              :title="aiLoading ? t('app.ai.thinking') : t('app.ai.askAI')"
           >
              <Bot :size="21" :stroke-width="2.4" :class="{ 'animate-pulse': aiLoading }" />
              <span v-if="aiLoading" class="text-xs font-bold hidden sm:inline">{{ t('app.ai.thinking') }}</span>
           </button>
         </div>

         <button
           @click="nextQuestion"
           :class="[
             'quiz-next flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl font-bold transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] flex-shrink-0',
             hasPhotoBg
               ? 'bg-brand-500 hover:bg-brand-400 text-white shadow-lg shadow-brand-500/25 ring-1 ring-inset ring-white/20'
               : 'bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/15 ring-1 ring-inset ring-white/10'
           ]"
         >
           <span class="text-base sm:text-lg">{{ currentIdx === total - 1 ? t('quiz.finish') : t('quiz.next') }}</span>
           <ChevronRight :size="19" :stroke-width="2.75" />
         </button>
      </div>
    </LiquidGlass>

    <!-- AI Loading Floating Sheet -->
    <LiquidGlass
      v-if="aiLoading"
      :radius="28"
      :thickness="74"
      :bezel="20"
      :blur="0.55"
      :specular-opacity="0.76"
      :specular-saturation="5.5"
      :tint="hasPhotoBg ? 'rgba(15, 23, 42, 0.28)' : 'rgba(255, 255, 255, 0.5)'"
      class="mt-5 p-5 sm:p-6 animate-glass-in"
    >
      <div class="flex items-center gap-3.5">
        <div
          :class="[
            'w-11 h-11 rounded-2xl shrink-0 flex items-center justify-center shadow-sm',
            hasPhotoBg ? 'bg-accent-500/25 text-accent-200 ring-1 ring-accent-400/35' : 'bg-accent-100/85 text-accent-700'
          ]"
        >
          <Bot :size="24" class="animate-pulse" />
        </div>
        <div :class="['font-bold text-lg', hasPhotoBg ? 'text-white' : 'text-slate-800']">
          {{ t('app.ai.thinking') }}
        </div>
        <div class="ml-auto flex items-center space-x-1.5">
          <div :class="['w-2 h-2 rounded-full animate-bounce-dots', hasPhotoBg ? 'bg-accent-300' : 'bg-accent-500']"></div>
          <div :class="['w-2 h-2 rounded-full animate-bounce-dots', hasPhotoBg ? 'bg-accent-300' : 'bg-accent-500']"></div>
          <div :class="['w-2 h-2 rounded-full animate-bounce-dots', hasPhotoBg ? 'bg-accent-300' : 'bg-accent-500']"></div>
        </div>
      </div>
    </LiquidGlass>

    <!-- AI Answer Floating Sheet -->
    <LiquidGlass
      v-if="showAIAnswer && aiAnswer"
      :radius="28"
      :thickness="74"
      :bezel="20"
      :blur="0.55"
      :specular-opacity="0.76"
      :specular-saturation="5.5"
      :tint="hasPhotoBg ? 'rgba(15, 23, 42, 0.28)' : 'rgba(255, 255, 255, 0.5)'"
      class="mt-5 p-6 md:p-7 animate-glass-in"
    >
      <div class="flex items-center gap-3.5 mb-4">
        <div
          :class="[
            'w-11 h-11 rounded-2xl shrink-0 flex items-center justify-center shadow-sm',
            hasPhotoBg ? 'bg-accent-500/25 text-accent-200 ring-1 ring-accent-400/35' : 'bg-accent-100/85 text-accent-700'
          ]"
        >
          <Bot :size="24" />
        </div>
        <div :class="['font-bold text-lg', hasPhotoBg ? 'text-white' : 'text-slate-800']">
          {{ t('app.ai.answerTitle') }}
        </div>
        <button
          @click="showAIAnswer = false"
          :class="[
            'mobile-touch-icon ml-auto w-9 h-9 rounded-full flex items-center justify-center transition-colors',
            hasPhotoBg
              ? 'bg-white/10 hover:bg-white/20 text-white/80 hover:text-white'
              : 'bg-slate-900/5 hover:bg-slate-900/10 text-slate-500 hover:text-slate-800'
          ]"
        >
          <X :size="18" />
        </button>
      </div>

      <div
        :class="[
          'rounded-2xl border p-4 sm:p-5',
          hasPhotoBg
            ? 'bg-slate-950/[0.38] border-white/[0.18] text-white/95'
            : 'bg-white/80 border-slate-200/70 text-slate-800'
        ]"
      >
        <div :class="['max-w-none', hasPhotoBg ? 'prose-ember text-white/95' : 'text-slate-800']">
          <div class="whitespace-pre-wrap text-sm sm:text-base leading-relaxed" v-html="renderMarkdown(aiAnswer)"></div>
        </div>
      </div>
    </LiquidGlass>
  </div>

  <!-- Image Modal -->
  <Teleport to="body">
    <div
      v-if="showImageModal"
      class="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/75 backdrop-blur-md animate-fade-in p-4 sm:p-6"
      @click="closeImageModal"
    >
      <div
        class="relative max-w-[92vw] max-h-[90vh] flex items-center justify-center"
        @click.stop
      >
        <LiquidGlass
          :radius="28"
          :thickness="70"
          :bezel="18"
          :blur="0.4"
          :specular-opacity="0.72"
          :specular-saturation="5"
          tint="rgba(15, 23, 42, 0.35)"
          class="lg-keep-tint p-2 sm:p-2.5 overflow-hidden shadow-2xl animate-glass-in"
        >
          <img
            :src="selectedImage"
            alt="Enlarged image"
            class="max-h-[84vh] max-w-[86vw] object-contain block rounded-[20px]"
          />
        </LiquidGlass>
        <LiquidGlass
          tag="button"
          type="button"
          radius="pill"
          :thickness="60"
          :bezel="14"
          :blur="0.45"
          :specular-opacity="0.78"
          tint="rgba(15, 23, 42, 0.45)"
          class="lg-keep-tint absolute -top-3 -right-3 sm:top-4 sm:right-4 w-11 h-11 text-white hover:scale-105 active:scale-95 flex items-center justify-center transition-transform shadow-lg"
          @click="closeImageModal"
        >
          <X :size="20" :stroke-width="2.5" />
        </LiquidGlass>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, h, nextTick, inject, watch } from 'vue'
import { enterRise, pulseCorrect, shakeWrong } from '@/utils/motion'
import { ArrowLeft, CheckCircle, XCircle, ChevronLeft, ChevronRight, Eye, EyeOff, RotateCcw, LayoutDashboard, Trophy, CheckSquare, X, Copy, Bot, HelpCircle } from '@/components/icons'
import LiquidGlass from './LiquidGlass.vue'
import type { Option, QuestionBank, QuestionItem } from '@/types/types'
import { useLanguage } from '../composables/useLanguage'
import { useAppearance } from '@/composables/useAppearance'
import { aiService } from '../services/aiService'
import {
  normalizeText,
  isJudgmentQuestion,
  isMultiSelectQuestion,
  isShortAnswerQuestion,
  isFillBlankQuestion,
  isOptionCorrect,
  normalizeJudgmentValue
} from '@/utils/questionParser'

interface Props {
  bank: QuestionBank
  initialQuestions?: QuestionItem[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  exit: []
}>()

const { t, language } = useLanguage()
const { hasPhotoBg } = useAppearance()

// Inject quiz stats functions from App.vue
const updateQuizStats = inject<(correct: number, total: number) => void>('updateQuizStats')
const resetQuizStats = inject<() => void>('resetQuizStats')

// Deterministic confetti items (avoids Math.random() re-evaluation on Vue re-renders)
const CONFETTI_EMOJIS = ['🎉', '⭐', '✨', '🏆', '💯'] as const
const confettiItems = Array.from({ length: 20 }, (_, idx) => ({
  id: idx,
  left: `${((idx * 37 + 11) % 96) + 2}%`,
  delay: `${((idx * 17) % 20) / 10}s`,
  duration: `${2 + ((idx * 13) % 30) / 10}s`,
  emoji: CONFETTI_EMOJIS[idx % CONFETTI_EMOJIS.length]
}))

// State
const questions = ref<QuestionItem[]>(props.initialQuestions ?? props.bank.questions ?? [])
const currentIdx = ref(0)
const userAnswers = ref<Record<number, string[]>>({})
const revealed = ref<Record<number, boolean>>({})
const answeredBeforeReveal = ref<Record<number, boolean>>({})
const lockedQuestions = ref<Record<number, boolean>>({})
const selfEvaluations = ref<Record<number, 'correct' | 'wrong'>>({})
const isFinished = ref(false)
const showImageModal = ref(false)
const selectedImage = ref('')
const copyStatus = ref<'idle' | 'copied' | 'failed'>('idle')
let copyStatusTimer: ReturnType<typeof setTimeout> | null = null
const showAIAnswer = ref(false)
const aiAnswer = ref('')
const aiLoading = ref(false)
let aiAbortController: AbortController | null = null
const blankInputRefs = ref<Record<number, HTMLInputElement>>({})
const textareaRef = ref<HTMLTextAreaElement | null>(null)

// Helpers for question classification
const isQuestionShortAnswer = (q: QuestionItem): boolean =>
  isShortAnswerQuestion(q) && (q.options?.length ?? 0) === 0

const isQuestionFillBlank = (q: QuestionItem): boolean =>
  !isQuestionShortAnswer(q) && (isFillBlankQuestion(q) || (q.options?.length ?? 0) === 0)

// Computed
const total = computed(() => questions.value.length)
const question = computed<QuestionItem | undefined>(() => questions.value[currentIdx.value])

const isJudgment = computed(() => (question.value ? isJudgmentQuestion(question.value) : false))
const isMultiSelect = computed(() =>
  question.value ? !isJudgment.value && isMultiSelectQuestion(question.value) : false
)
const isShortAnswer = computed(() => (question.value ? isQuestionShortAnswer(question.value) : false))
const isFillBlank = computed(() => (question.value ? isQuestionFillBlank(question.value) : false))

const currentBlankCount = computed(() => getBlankCount(question.value))

const isCurrentLocked = computed(
  () => !!revealed.value[currentIdx.value] || !!lockedQuestions.value[currentIdx.value]
)

const isCurrentUngradable = computed(() => {
  if (!question.value || isShortAnswer.value) return false
  return (question.value.correctAnswer?.length ?? 0) === 0
})

const copyButtonText = computed(() => {
  if (copyStatus.value === 'copied') return t('quiz.copied')
  if (copyStatus.value === 'failed') return t('quiz.copyFailed')
  return t('quiz.copyQuestion')
})

const getBlankCount = (q?: QuestionItem): number => {
  if (!q) return 1
  if (q.correctAnswer && q.correctAnswer.length > 1) {
    return q.correctAnswer.length
  }

  const title = q.title || ''
  let count = 0

  const bracketMatches = title.match(/[（(]\s*[）)]/g)
  if (bracketMatches) {
    count += bracketMatches.length
  }

  const underlineMatches = title.match(/_{3,}/g)
  if (underlineMatches) {
    count += underlineMatches.length
  }

  const titleWithoutBrackets = title.replace(/[（(]\s*[）)]/g, '')
  const chineseSpaceMatches = titleWithoutBrackets.match(/[\u4e00-\u9fff]\s[\u4e00-\u9fff]/g)
  if (chineseSpaceMatches) {
    count += chineseSpaceMatches.length
  }

  return count > 0 ? count : 1
}

const checkAnswer = (q: QuestionItem, userAns: string[]): boolean | null => {
  const correct = q.correctAnswer || []
  if (correct.length === 0) return null

  if (isQuestionShortAnswer(q)) {
    return null
  }

  if (isQuestionFillBlank(q)) {
    const blankCount = getBlankCount(q)

    if (blankCount > 1 && correct.length >= blankCount) {
      if (userAns.length < blankCount) return false

      for (let i = 0; i < blankCount; i++) {
        if (!userAns[i] || !correct[i]) return false
        const userNorm = normalizeText(userAns[i])
        const correctNorm = normalizeText(correct[i])
        if (!userNorm || !correctNorm) return false

        if (userNorm === correctNorm) continue
        if (userNorm.length > correctNorm.length && userNorm.includes(correctNorm)) continue
        return false
      }
      return true
    }

    const combinedUser = blankCount > 1 ? userAns.slice(0, blankCount).join(' ') : (userAns[0] || '')
    const userNorm = normalizeText(combinedUser)
    if (!userNorm) return false

    return correct.some((c) => {
      const correctNorm = normalizeText(c)
      if (!correctNorm) return false
      if (userNorm === correctNorm) return true
      if (userNorm.length > correctNorm.length && userNorm.includes(correctNorm)) return true
      return false
    })
  }

  // Choice & judgment questions: use isOptionCorrect consistently with option highlighting
  if (q.options && q.options.length > 0) {
    const correctOptions = q.options.filter((opt) => isOptionCorrect(q, opt))
    if (correctOptions.length > 0) {
      if (userAns.length !== correctOptions.length) return false
      const selectedNormSet = new Set(userAns.map((val) => normalizeText(val)))
      const correctNormSet = new Set(correctOptions.map((opt) => normalizeText(opt.text)))
      if (selectedNormSet.size !== correctNormSet.size) return false
      for (const val of selectedNormSet) {
        if (!correctNormSet.has(val)) return false
      }
      return true
    }
  }

  if (userAns.length !== correct.length) return false
  const s1 = userAns.map((val) => normalizeText(val)).sort()
  const s2 = correct.map((val) => normalizeText(val)).sort()
  return s1.every((val, index) => val === s2[index])
}

const getQuestionStatus = (idx: number): 'correct' | 'wrong' | 'unanswered' => {
  if (idx < 0 || idx >= questions.value.length) return 'unanswered'
  if (!revealed.value[idx]) return 'unanswered'

  const q = questions.value[idx]
  if (isQuestionShortAnswer(q)) {
    const evalStatus = selfEvaluations.value[idx]
    return evalStatus ?? 'unanswered'
  }

  if ((q.correctAnswer?.length ?? 0) === 0) {
    return 'unanswered'
  }

  if (answeredBeforeReveal.value[idx]) {
    const res = checkAnswer(q, userAnswers.value[idx] || [])
    if (res === true) return 'correct'
    if (res === false) return 'wrong'
    return 'unanswered'
  }

  // Directly revealed without answering first
  return 'wrong'
}

const isCurrentCorrect = computed(() => getQuestionStatus(currentIdx.value) === 'correct')

const results = computed(() => {
  let correct = 0
  let wrong = 0
  let unanswered = 0

  for (let idx = 0; idx < questions.value.length; idx++) {
    const status = getQuestionStatus(idx)
    if (status === 'correct') correct++
    else if (status === 'wrong') wrong++
    else unanswered++
  }

  return { correct, wrong, unanswered }
})

const isPerfect = computed(
  () => total.value > 0 && results.value.wrong === 0 && results.value.correct === total.value
)

const isIncomplete = computed(
  () => !isPerfect.value && results.value.wrong === 0 && results.value.unanswered > 0
)

const resultsTitle = computed(() => {
  if (isPerfect.value) return t('quiz.results.perfectTitle')
  if (isIncomplete.value) return t('quiz.results.incompleteTitle')
  return t('quiz.results.title')
})

const resultsMessage = computed(() => {
  if (isPerfect.value) return t('quiz.results.msgPerfect')
  if (isIncomplete.value) return t('quiz.results.msgIncomplete')
  return t('quiz.results.msgKeepGoing')
})

// HTML & Code rendering helpers
const HTML_TAG_REGEX =
  /<\/?[a-z][a-z0-9-]*(?:\s+[a-z_:][\w:.-]*(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*\s*\/?>/i

const isHtml = (text: string): boolean => {
  return HTML_TAG_REGEX.test(text) || text.includes('&lt;') || text.includes('&nbsp;')
}

const renderTitle = (title: string) => {
  if (HTML_TAG_REGEX.test(title)) {
    const processedTitle = title
      .replace(/\\"/g, '"')
      .replace(/\\'/g, "'")

    return h('div', {
      class: 'text-xl md:text-3xl font-bold text-slate-800 leading-relaxed drop-shadow-sm select-text question-content'
    }, [
      h('span', {}, processedTitle)
    ])
  }

  const hasBracesAndSemi = /\{[\s\S]*;[\s\S]*\}/.test(title)
  const looksLikeJs =
    /\bfunction\s+\w*\s*\([^)]*\)\s*\{/.test(title) ||
    /\b(?:const|let|var)\s+\w+\s*=\s*[^;]+;/.test(title) ||
    /\bconsole\.log\s*\(/.test(title) ||
    hasBracesAndSemi

  const looksLikePy =
    /\bdef\s+\w+\s*\([^)]*\)\s*:/.test(title) ||
    /\bclass\s+\w+(?:\([^)]*\))?\s*:/.test(title) ||
    /\bprint\s*\(/.test(title) ||
    /(?:^|\n)>>>\s+/.test(title) ||
    /\b(?:from\s+\w+\s+import\s+\w+|import\s+\w+(?:\s+as\s+\w+)?(?:\n|;))/.test(title) ||
    /\b(?:if|elif|while|for)\s+[^:\n]+:\s*(?:\n|\s*(?:print\(|return\b|pass\b|break\b|continue\b|\w+\s*=))/.test(title)

  if (looksLikeJs || looksLikePy) {
    let formatted = title
    if (looksLikeJs) {
      formatted = formatted
        .replace(/\)\s*\{/g, ') {\n')
        .replace(/\{\s*/g, '{\n')
        .replace(/;\s*/g, ';\n')
        .replace(/\}\s*/g, '\n}')
    }
    if (looksLikePy) {
      formatted = formatted
        .replace(/\s+def\s+/g, '\ndef ')
        .replace(/\s+class\s+/g, '\nclass ')
        .replace(/\s+if\s+/g, '\nif ')
        .replace(/\s+elif\s+/g, '\nelif ')
        .replace(/\s+else\s*:/g, '\nelse:')
        .replace(/\s+while\s+/g, '\nwhile ')
        .replace(/\s+for\s+/g, '\nfor ')
        .replace(/:\s*print\(/g, ':\nprint(')
        .replace(/\)\s+if\s+/g, ')\nif ')
        .replace(/\)\s+while\s+/g, ')\nwhile ')
        .replace(/\{\s*/g, '{\n')
        .replace(/,\s*"/g, ',\n"')
        .replace(/\}\s*print/g, '\n}\nprint')
    }

    const applyIndent = (code: string, lang: 'js' | 'py') => {
      const lines = code.split('\n').map((l) => l.trim())
      let indent = 0
      const out: string[] = []
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i]
        if (lang === 'js') {
          if (/^\}/.test(line)) indent = Math.max(0, indent - 1)
          out.push(`${'  '.repeat(indent)}${line}`)
          if (/\{$/.test(line)) indent++
        } else {
          const startsBlock = /^(def|class|if|elif|else:|for|while)\b/.test(line)
          const isCallOrPrint = /^[a-zA-Z_]\w*\s*\(/.test(line) || /^print\(/.test(line)
          if (isCallOrPrint) indent = 0
          out.push(`${'  '.repeat(indent)}${line}`)
          if (line.endsWith(':')) indent = 1
          if (startsBlock && !line.endsWith(':')) indent = 0
        }
      }
      return out.join('\n')
    }

    formatted = applyIndent(formatted, looksLikeJs ? 'js' : 'py')
    const photo = hasPhotoBg.value
    return h('div', {
      class: photo
        ? 'rounded-2xl border border-white/[0.18] bg-slate-950/[0.38] p-4 shadow-sm'
        : 'rounded-2xl border border-slate-200/80 bg-slate-900/[0.04] p-4 shadow-sm'
    }, [
      h('pre', {
        class: `text-base md:text-lg font-mono whitespace-pre-wrap leading-relaxed select-text ${photo ? 'text-white/95' : 'text-slate-800'}`
      }, formatted)
    ])
  }

  return h('h2', {
    class: `text-xl md:text-3xl font-bold leading-relaxed tracking-tight select-text ${hasPhotoBg.value ? 'text-white' : 'text-slate-800'}`
  }, title)
}

// Option matching & styling helpers
const isSelectedOption = (opt: Option): boolean => {
  return (userAnswers.value[currentIdx.value] || []).includes(opt.text)
}

const isActualCorrectOption = (opt: Option): boolean => {
  return question.value ? isOptionCorrect(question.value, opt) : false
}

const getOptionClasses = (opt: Option): string => {
  const isSelected = isSelectedOption(opt)
  const isActualAnswer = isActualCorrectOption(opt)
  const photo = hasPhotoBg.value
  const cursorClass = isCurrentLocked.value ? 'cursor-default' : 'cursor-pointer'

  let containerClass = photo
    ? `border-white/20 bg-white/10 hover:bg-white/[0.18] text-white ${cursorClass} shadow-sm backdrop-blur-md`
    : `border-slate-200/70 bg-white/55 hover:bg-white/80 text-slate-800 ${cursorClass} shadow-sm backdrop-blur-md`

  if (revealed.value[currentIdx.value]) {
    if (isActualAnswer) {
      containerClass = photo
        ? 'border-sage-400/80 bg-sage-500/[0.22] text-white shadow-md ring-1 ring-sage-400/40 cursor-default backdrop-blur-md'
        : 'border-sage-400 bg-sage-50/80 text-sage-900 shadow-md ring-1 ring-sage-400/40 cursor-default backdrop-blur-md'
    } else if (isSelected && !isActualAnswer) {
      containerClass = photo
        ? 'border-red-400/80 bg-red-500/[0.22] text-white shadow-md ring-1 ring-red-400/40 cursor-default backdrop-blur-md'
        : 'border-red-400 bg-red-50/80 text-red-900 shadow-md ring-1 ring-red-400/40 cursor-default backdrop-blur-md'
    } else {
      containerClass = photo
        ? 'border-white/10 bg-white/5 text-white/60 opacity-45 cursor-default'
        : 'border-transparent bg-slate-100/40 text-slate-500 opacity-45 cursor-default'
    }
  } else if (isSelected) {
    containerClass = photo
      ? `border-brand-400/80 bg-brand-500/[0.22] text-white ring-1 ring-brand-400/40 shadow-md ${cursorClass} backdrop-blur-md`
      : `border-brand-500/70 bg-brand-50/80 text-brand-900 ring-1 ring-brand-400/30 shadow-md ${cursorClass} backdrop-blur-md`
  }

  return `relative p-5 rounded-2xl border-2 transition-all duration-200 flex items-start gap-4 group active:scale-[0.99] select-none ${containerClass}`
}

const getMarkerClasses = (opt: Option): string => {
  const isSelected = isSelectedOption(opt)
  const isActualAnswer = isActualCorrectOption(opt)
  const photo = hasPhotoBg.value

  let markerClass = photo
    ? 'border-white/35 bg-white/10'
    : 'border-slate-300/80 bg-white/75'

  if (revealed.value[currentIdx.value]) {
    if (isActualAnswer) {
      markerClass = 'bg-sage-500 border-sage-500 text-white'
    } else if (isSelected && !isActualAnswer) {
      markerClass = 'bg-red-500 border-red-500 text-white'
    }
  } else if (isSelected) {
    markerClass = 'bg-brand-500 border-brand-500 text-white scale-110'
  }

  return `mt-0.5 w-6 h-6 ${isMultiSelect.value ? 'rounded-lg' : 'rounded-full'} border-2 flex items-center justify-center shrink-0 transition-all duration-300 shadow-sm ${markerClass}`
}

const getTextClasses = (opt: Option): string => {
  const isSelected = isSelectedOption(opt)
  const isActualAnswer = isActualCorrectOption(opt)
  const photo = hasPhotoBg.value

  let textClass = photo ? 'text-white' : 'text-slate-800'

  if (revealed.value[currentIdx.value]) {
    if (isActualAnswer) {
      textClass = photo ? 'text-white' : 'text-sage-900'
    } else if (isSelected && !isActualAnswer) {
      textClass = photo ? 'text-white' : 'text-red-900'
    }
  } else if (isSelected) {
    textClass = photo ? 'text-white' : 'text-brand-900'
  }

  return `quiz-option-text flex-1 font-bold text-lg leading-snug ${textClass}`
}

const getOptionText = (opt: Option): string => {
  if (isJudgment.value) {
    const judgeVal = normalizeJudgmentValue(opt.text) ?? normalizeJudgmentValue(opt.label)
    if (judgeVal === 'true') return t('quiz.judgmentTrue')
    if (judgeVal === 'false') return t('quiz.judgmentFalse')
  }
  return opt.text
}

const formatAnswerDisplay = (ans: string): string => {
  if (isJudgment.value) {
    const judgeVal = normalizeJudgmentValue(ans)
    if (judgeVal === 'true') return t('quiz.judgmentTrue')
    if (judgeVal === 'false') return t('quiz.judgmentFalse')
  }
  return ans
}

const getImageUrl = (imagePath: string): string => {
  if (!imagePath) return ''
  if (/^(?:https?:\/\/|data:|blob:|\/\/)/i.test(imagePath)) {
    return imagePath
  }

  const baseUrl = import.meta.env.BASE_URL || '/'
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`

  if (imagePath.startsWith(normalizedBase)) {
    return imagePath
  }

  const cleanPath = imagePath.startsWith('/') ? imagePath.slice(1) : imagePath
  return `${normalizedBase}${cleanPath}`
}

const openImageModal = (imageUrl: string) => {
  selectedImage.value = imageUrl
  showImageModal.value = true
}

const closeImageModal = () => {
  showImageModal.value = false
  selectedImage.value = ''
}

const setCopyFeedback = (status: 'copied' | 'failed') => {
  copyStatus.value = status
  if (copyStatusTimer) {
    clearTimeout(copyStatusTimer)
  }
  copyStatusTimer = setTimeout(() => {
    copyStatus.value = 'idle'
    copyStatusTimer = null
  }, 2000)
}

const copyQuestion = async () => {
  if (!question.value) return

  let textToCopy = `${question.value.title}\n\n`

  if (question.value.options && question.value.options.length > 0) {
    textToCopy += `${t('quiz.copyOptionsLabel')}\n`
    question.value.options.forEach((option) => {
      if (isJudgment.value) {
        textToCopy += `- ${getOptionText(option)}\n`
      } else {
        textToCopy += `${option.label}. ${option.text}\n`
      }
    })
  }

  if (question.value.correctAnswer && question.value.correctAnswer.length > 0) {
    textToCopy += `\n${t('quiz.copyAnswerLabel')}${question.value.correctAnswer.join(', ')}`
  }

  try {
    await navigator.clipboard.writeText(textToCopy)
    setCopyFeedback('copied')
  } catch (error) {
    console.error('Copy failed:', error)
    try {
      const textArea = document.createElement('textarea')
      textArea.value = textToCopy
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopyFeedback('copied')
    } catch (fallbackError) {
      console.error('Fallback copy failed:', fallbackError)
      setCopyFeedback('failed')
    }
  }
}

// Interaction handlers
const setBlankInputRef = (index: number, el: unknown) => {
  if (el instanceof HTMLInputElement) {
    blankInputRefs.value[index] = el
  } else {
    delete blankInputRefs.value[index]
  }
}

const handleSelect = (val: string) => {
  if (isCurrentLocked.value) return

  const current = userAnswers.value[currentIdx.value] || []
  if (isMultiSelect.value) {
    if (current.includes(val)) {
      userAnswers.value[currentIdx.value] = current.filter((v) => v !== val)
    } else {
      userAnswers.value[currentIdx.value] = [...current, val]
    }
  } else {
    userAnswers.value[currentIdx.value] = [val]
    answeredBeforeReveal.value[currentIdx.value] = true
    lockedQuestions.value[currentIdx.value] = true
    setRevealed(currentIdx.value, true)
    playAnswerFeedback()
  }
}

const playAnswerFeedback = () => {
  nextTick(() => {
    const opts = Array.from(document.querySelectorAll<HTMLElement>('.quiz-option'))
    const correct = opts.filter(el => el.className.includes('sage'))
    const wrong = opts.filter(el => el.className.includes('red-'))
    pulseCorrect(correct)
    shakeWrong(wrong)
  })
}

const submitMultiSelect = () => {
  if (isCurrentLocked.value) return
  if ((userAnswers.value[currentIdx.value] || []).length === 0) return
  answeredBeforeReveal.value[currentIdx.value] = true
  lockedQuestions.value[currentIdx.value] = true
  setRevealed(currentIdx.value, true)
  playAnswerFeedback()
}

const handleShortAnswerChange = (e: Event) => {
  if (revealed.value[currentIdx.value]) return
  const val = (e.target as HTMLTextAreaElement).value
  userAnswers.value[currentIdx.value] = [val]
}

const revealShortAnswer = () => {
  setRevealed(currentIdx.value, true)
}

const setSelfEvaluation = (evalResult: 'correct' | 'wrong') => {
  selfEvaluations.value[currentIdx.value] = evalResult
  updateQuizStatsImmediate()
}

const handleTextChange = (e: Event) => {
  if (isCurrentLocked.value) return
  const val = (e.target as HTMLTextAreaElement).value
  userAnswers.value[currentIdx.value] = [val]
}

const submitFillBlank = () => {
  if (isCurrentLocked.value || !hasValidAnswers()) return
  answeredBeforeReveal.value[currentIdx.value] = true
  lockedQuestions.value[currentIdx.value] = true
  setRevealed(currentIdx.value, true)
}

const handleBlankKeyDown = (index: number, e: KeyboardEvent) => {
  if (isCurrentLocked.value) return

  const blankCount = getBlankCount(question.value)

  if (e.key === 'ArrowUp') {
    e.preventDefault()
    const prevIndex = index > 0 ? index - 1 : blankCount - 1
    const prevInput = blankInputRefs.value[prevIndex]
    if (prevInput) {
      prevInput.focus()
      setTimeout(() => {
        prevInput.setSelectionRange(prevInput.value.length, prevInput.value.length)
      }, 0)
    }
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    const nextIndex = index < blankCount - 1 ? index + 1 : 0
    const nextInput = blankInputRefs.value[nextIndex]
    if (nextInput) {
      nextInput.focus()
      setTimeout(() => {
        nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length)
      }, 0)
    }
  } else if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    const currentValue = userAnswers.value[currentIdx.value]?.[index] || ''
    if (currentValue.trim()) {
      let nextEmptyIndex = -1
      const currentAnswers = userAnswers.value[currentIdx.value] || []

      for (let i = index + 1; i < blankCount; i++) {
        if (!currentAnswers[i] || !currentAnswers[i].trim()) {
          nextEmptyIndex = i
          break
        }
      }

      if (nextEmptyIndex === -1) {
        for (let i = 0; i < index; i++) {
          if (!currentAnswers[i] || !currentAnswers[i].trim()) {
            nextEmptyIndex = i
            break
          }
        }
      }

      if (nextEmptyIndex !== -1) {
        blankInputRefs.value[nextEmptyIndex]?.focus()
      } else if (hasValidAnswers()) {
        submitFillBlank()
      }
    }
  }
}

const handleBlankChange = (index: number, e: Event) => {
  if (isCurrentLocked.value) return
  const val = (e.target as HTMLInputElement).value
  const blankCount = getBlankCount(question.value)
  const current = userAnswers.value[currentIdx.value] || []
  const newAnswers = Array.from({ length: Math.max(blankCount, index + 1) }, (_, i) => current[i] ?? '')
  newAnswers[index] = val
  userAnswers.value[currentIdx.value] = newAnswers
}

const isBlankCorrect = (index: number): boolean => {
  if (!question.value) return false
  const userAns = userAnswers.value[currentIdx.value] || []
  const correctAns = question.value.correctAnswer || []

  if (index >= correctAns.length || index >= userAns.length) return false

  const userNorm = normalizeText(userAns[index] || '')
  const correctNorm = normalizeText(correctAns[index] || '')
  if (!userNorm || !correctNorm) return false

  if (userNorm === correctNorm) return true
  if (userNorm.length > correctNorm.length && userNorm.includes(correctNorm)) return true

  return false
}

const hasValidAnswers = (): boolean => {
  if (!question.value) return false
  const current = userAnswers.value[currentIdx.value] || []
  const blankCount = getBlankCount(question.value)

  for (let i = 0; i < blankCount; i++) {
    if (!current[i] || !current[i].trim()) {
      return false
    }
  }
  return true
}

const handleTextKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    if (hasValidAnswers()) {
      submitFillBlank()
    }
  }
}

const setRevealed = (idx: number, value: boolean) => {
  revealed.value[idx] = value
  if (value && question.value && !isQuestionShortAnswer(question.value)) {
    lockedQuestions.value[idx] = true
  }
  updateQuizStatsImmediate()
}

const updateQuizStatsImmediate = () => {
  if (updateQuizStats) {
    updateQuizStats(results.value.correct, questions.value.length)
  }
}

const resetAIState = () => {
  if (aiAbortController) {
    aiAbortController.abort()
    aiAbortController = null
  }
  showAIAnswer.value = false
  aiAnswer.value = ''
  aiLoading.value = false
}

const nextQuestion = () => {
  resetAIState()
  blankInputRefs.value = {}

  if (currentIdx.value < total.value - 1) {
    currentIdx.value++
    autoFocusInput()
  } else {
    isFinished.value = true
  }
}

const prevQuestion = () => {
  resetAIState()
  blankInputRefs.value = {}

  if (currentIdx.value > 0) {
    currentIdx.value--
    autoFocusInput()
  }
}

const autoFocusInput = () => {
  nextTick(() => {
    if (!question.value || revealed.value[currentIdx.value] || isCurrentLocked.value) return

    if (isShortAnswer.value) {
      textareaRef.value?.focus()
      return
    }

    if (isFillBlank.value) {
      const blankCount = getBlankCount(question.value)
      if (blankCount > 1) {
        blankInputRefs.value[0]?.focus()
      } else {
        textareaRef.value?.focus()
      }
    }
  })
}

const toggleReveal = () => {
  setRevealed(currentIdx.value, !revealed.value[currentIdx.value])
}

const handleRetryMistakes = () => {
  resetAIState()
  const wrongQuestions = questions.value.filter((_, idx) => getQuestionStatus(idx) === 'wrong')

  if (wrongQuestions.length > 0) {
    questions.value = wrongQuestions
    currentIdx.value = 0
    userAnswers.value = {}
    revealed.value = {}
    answeredBeforeReveal.value = {}
    lockedQuestions.value = {}
    selfEvaluations.value = {}
    blankInputRefs.value = {}
    isFinished.value = false

    if (updateQuizStats) {
      updateQuizStats(0, wrongQuestions.length)
    }
    autoFocusInput()
  }
}

const askAI = async () => {
  if (!question.value) return

  if (!aiService.hasValidConfig()) {
    alert(t('app.ai.noConfig'))
    return
  }

  resetAIState()

  const controller = new AbortController()
  aiAbortController = controller
  const requestIdx = currentIdx.value
  const requestQuestionId = question.value.id

  aiLoading.value = true

  try {
    const answer = await aiService.askQuestion({
      question: question.value.title,
      options: question.value.options || [],
      questionType: question.value.type,
      correctAnswer: question.value.correctAnswer || [],
      lang: language.value,
      signal: controller.signal
    })

    if (
      controller.signal.aborted ||
      currentIdx.value !== requestIdx ||
      question.value?.id !== requestQuestionId
    ) {
      return
    }

    aiAnswer.value = answer
    showAIAnswer.value = true
  } catch (error) {
    if (controller.signal.aborted || (error instanceof Error && error.name === 'AbortError')) {
      return
    }
    console.error('AI request failed:', error)
    alert(error instanceof Error ? error.message : t('app.ai.error'))
  } finally {
    if (aiAbortController === controller) {
      aiAbortController = null
      aiLoading.value = false
    }
  }
}

const escapeHtml = (raw: string): string =>
  raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const renderMarkdown = (text: string): string => {
  if (!text) return ''

  const escaped = escapeHtml(text)
  const placeholders: string[] = []
  const stash = (html: string): string => {
    const idx = placeholders.push(html) - 1
    return `\u0000CODE_PLACEHOLDER_${idx}\u0000`
  }

  const photo = hasPhotoBg.value
  const preClass = photo
    ? 'bg-white/10 text-white/95 border border-white/15 p-3 rounded-xl overflow-x-auto my-2'
    : 'bg-slate-100 text-slate-800 border border-slate-200/70 p-3 rounded-xl overflow-x-auto my-2'
  const codeClass = photo
    ? 'bg-white/15 text-white px-1.5 py-0.5 rounded text-sm'
    : 'bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded text-sm'

  // Extract fenced code blocks first so inner characters are never touched by bold/italic/newline regexes
  let result = escaped.replace(/```(?:[a-zA-Z0-9_+-]+)?\n?([\s\S]*?)```/g, (_, code: string) =>
    stash(`<pre class="${preClass}"><code>${code.replace(/\n$/, '')}</code></pre>`)
  )

  // Extract inline code
  result = result.replace(/`([^`\n]+)`/g, (_, code: string) =>
    stash(`<code class="${codeClass}">${code}</code>`)
  )

  // Format bold, italic, and line breaks on regular prose
  result = result
    .replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br>')

  // Restore protected code placeholders
  return result.replace(/\u0000CODE_PLACEHOLDER_(\d+)\u0000/g, (_, idxStr: string) => {
    return placeholders[Number(idxStr)] ?? ''
  })
}

// Keyboard navigation
const handleKey = (e: KeyboardEvent) => {
  if (showImageModal.value) {
    if (e.key === 'Escape') {
      closeImageModal()
    }
    return
  }

  const target = e.target as HTMLElement | null
  if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
    return
  }

  if (!isFinished.value && total.value > 0) {
    if (e.key === 'ArrowRight' && currentIdx.value < total.value - 1) {
      nextQuestion()
    } else if (e.key === 'ArrowLeft' && currentIdx.value > 0) {
      prevQuestion()
    }
  }
}

watch(currentIdx, () => {
  nextTick(() => enterRise(document.querySelectorAll('.quiz-option'), { y: 8, duration: 320, staggerMs: 40 }))
})

onMounted(() => {
  window.addEventListener('keydown', handleKey)
  nextTick(() => enterRise(document.querySelectorAll('.quiz-option'), { y: 8, duration: 320, staggerMs: 40 }))
  autoFocusInput()
  if (updateQuizStats) {
    updateQuizStats(0, questions.value.length)
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKey)
  resetAIState()
  if (copyStatusTimer) {
    clearTimeout(copyStatusTimer)
    copyStatusTimer = null
  }
  if (resetQuizStats) {
    resetQuizStats()
  }
})
</script>