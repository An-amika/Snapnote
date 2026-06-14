import { Mic, Square } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "react-toastify";

function VoiceInput({ setter }) {

  const [isListening, setIsListening] =
    useState(false);

  const recognitionRef = useRef(null);

  const startListening = () => {

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

      toast.error(
        "Speech recognition is not supported!"
      );

      return;

    }

    const recognition =
      new SpeechRecognition();

    recognitionRef.current = recognition;

    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = true;

    let oldText = "";

    setter(prev => {

      oldText = prev;

      return prev;

    });

    recognition.onresult = (event) => {

      let transcript = "";

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {

        transcript +=
          event.results[i][0].transcript;

      }

      setter(

        oldText

          ? oldText + " " + transcript

          : transcript

      );

    };

    recognition.onend = () => {

      setIsListening(false);

    };

    recognition.start();

    setIsListening(true);

  };

  const stopListening = () => {

    recognitionRef.current?.stop();

    setIsListening(false);

  };

  return (

    <button
      type="button"
      onClick={
        isListening
          ? stopListening
          : startListening
      }
      className="transition-all duration-300"
    >

      {

        isListening

          ?

          <Square
            size={20}
            className="
            text-red-500
            animate-pulse
            "
          />

          :

          <Mic
            size={20}
            className="
            text-gray-400
            hover:text-red-500
            "
          />

      }

    </button>

  );

}

export default VoiceInput;