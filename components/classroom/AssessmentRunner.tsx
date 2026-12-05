'use client';

import React, { useState } from 'react';
import { Assessment, Question, QuestionOption, Attempt } from '@/types/assessments';
import { UUID } from '@/types/common';
import {
  useCreateAttempt,
  useUpsertAttemptAnswer,
  useGradeAttempt,
  useIssueCertificate,
} from '@/hooks/useAssessments';

interface AssessmentRunnerProps {
  assessment: Assessment;
  enrollmentId: UUID;
  questions: Question[];
  optionsByQuestion: Record<UUID, QuestionOption[]>;
}

export function AssessmentRunner({
  assessment,
  enrollmentId,
  questions,
  optionsByQuestion,
}: AssessmentRunnerProps) {
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<Record<UUID, UUID[]>>({});
  const [gradedResult, setGradedResult] = useState<Attempt | null>(null);

  const createAttempt = useCreateAttempt();
  const upsertAnswer = useUpsertAttemptAnswer();
  const gradeAttempt = useGradeAttempt();
  const issueCertificate = useIssueCertificate();

  const handleStart = async () => {
    const newAttempt = await createAttempt.mutateAsync({
      assessment: assessment.id,
      enrollment: enrollmentId,
    });
    setAttempt(newAttempt);
    setGradedResult(null);
  };

  const handleSelectOption = async (questionId: UUID, optionId: UUID) => {
    if (!attempt) return;
    const option_ids = [optionId];
    setSelectedOptions((prev) => ({ ...prev, [questionId]: option_ids }));

    await upsertAnswer.mutateAsync({
      attempt: attempt.id,
      question: questionId,
      option_ids,
    });
  };

  const handleSubmitExam = async () => {
    if (!attempt) return;
    const result = await gradeAttempt.mutateAsync(attempt.id);
    setGradedResult(result);

    if (result.passed && assessment.is_final) {
      await issueCertificate.mutateAsync(enrollmentId).catch(() => null);
    }
  };

  if (!attempt) {
    return (
      <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-4">
        <h3 className="text-lg font-bold">{assessment.title}</h3>
        <p className="text-sm text-slate-600">{assessment.instructions}</p>
        <div className="text-xs text-slate-500 space-x-4">
          <span>Nota mínima: {assessment.passing_score ?? 70}%</span>
          <span>Intentos máx: {assessment.max_attempts ?? 'Ilimitados'}</span>
        </div>
        <button
          onClick={handleStart}
          disabled={createAttempt.isPending}
          className="px-5 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-medium"
        >
          Iniciar Evaluación
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-6">
      <h3 className="text-lg font-bold">{assessment.title}</h3>

      {questions.map((q, index) => (
        <div key={q.id} className="space-y-2 border-b pb-4">
          <p className="font-medium text-slate-800">
            {index + 1}. {q.statement}
          </p>
          <div className="space-y-1.5 pl-4">
            {(optionsByQuestion[q.id] || []).map((opt) => {
              const checked = (selectedOptions[q.id] || []).includes(opt.id);
              return (
                <label key={opt.id} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="radio"
                    name={q.id}
                    checked={checked}
                    disabled={!!gradedResult}
                    onChange={() => handleSelectOption(q.id, opt.id)}
                  />
                  <span>{opt.text}</span>
                </label>
              );
            })}
          </div>
        </div>
      ))}

      {gradedResult ? (
        <div
          className={`p-4 rounded-lg ${
            gradedResult.passed
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}
        >
          <p className="font-bold">
            Resultado: {gradedResult.score}% —{' '}
            {gradedResult.passed ? 'Aprobado' : 'No aprobado'}
          </p>
        </div>
      ) : (
        <button
          onClick={handleSubmitExam}
          disabled={gradeAttempt.isPending}
          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium"
        >
          Enviar y Calificar
        </button>
      )}
    </div>
  );
}